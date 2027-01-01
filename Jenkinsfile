pipeline {
    agent any

    options {
        timestamps()
        skipDefaultCheckout(true)
    }

    environment {
        BACKEND_IMAGE = 'pricetracker-backend'
        FRONTEND_IMAGE = 'pricetracker-frontend'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Frontend Dependencies') {
            steps {
                dir('client') {
                    bat 'npm ci --fetch-retries=5 --fetch-retry-mintimeout=20000 --fetch-retry-maxtimeout=120000 --fetch-timeout=300000 --maxsockets=5'
                }
            }
        }

        stage('Frontend Lint') {
            steps {
                dir('client') {
                    bat 'npm run lint'
                }
            }
        }

        stage('Frontend Build') {
            steps {
                dir('client') {
                    bat 'npm run build'
                }
            }
        }

        stage('Install Backend Dependencies') {
            steps {
                dir('server') {
                    bat 'npm ci --fetch-retries=5 --fetch-retry-mintimeout=20000 --fetch-retry-maxtimeout=120000 --fetch-timeout=300000 --maxsockets=5'
                }
            }
        }

        stage('Build Backend Docker Image') {
            steps {
                bat 'docker build -t %BACKEND_IMAGE%:%BUILD_NUMBER% -t %BACKEND_IMAGE%:latest ./server'
            }
        }

        stage('Build Frontend Docker Image') {
            steps {
                bat 'docker build -t %FRONTEND_IMAGE%:%BUILD_NUMBER% -t %FRONTEND_IMAGE%:latest ./client'
            }
        }

        stage('Deploy with Docker Compose') {
            steps {
                withCredentials([
                    file(credentialsId: 'pricetracker-env', variable: 'ENV_FILE')
                ]) {
                    script {
                        try {
                            bat 'copy /Y "%ENV_FILE%" "server\\.env" >NUL'
                            bat '"C:\\Users\\preya\\.docker\\cli-plugins\\docker-compose.exe" -p pricetracker up -d --no-build'
                        } finally {
                            bat 'if exist "server\\.env" del /F /Q "server\\.env"'
                        }
                    }
                }
            }
        }

        stage('Verify Deployment') {
            steps {
                bat '''
                    powershell -NoProfile -Command "$ErrorActionPreference='Stop'; for ($i = 0; $i -lt 12; $i++) { try { $r = Invoke-RestMethod 'http://localhost:3000/api/health' -TimeoutSec 5; if ($r.success -eq $true) { Write-Host 'PriceTracker deployment is healthy'; exit 0 } } catch { Start-Sleep -Seconds 5 } }; Write-Error 'Deployment health check failed'; exit 1"
                '''
            }
        }
    }

    post {
        success {
            echo 'PriceTracker CI/CD pipeline completed successfully!'
        }

        failure {
            echo 'PriceTracker CI/CD pipeline failed. Check the stage logs.'
        }
    }
}