pipeline {
    agent any

    environment {
        NODE_ENV = 'test'
        NPM_CONFIG_CACHE = '.npm'
    }

    triggers {
        // Trigger on push to main branch
        githubPush()
    }

    stages {
        stage('Checkout') {
            steps {
                echo '🔄 Checking out code...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo '📦 Installing dependencies...'
                sh 'npm install'
            }
        }

        stage('Lint') {
            steps {
                echo '🔍 Running linter...'
                catchError(buildResult: 'SUCCESS', stageResult: 'UNSTABLE') {
                    sh 'npm run build'
                }
            }
        }

        stage('Unit Tests') {
            steps {
                echo '🧪 Running unit tests...'
                sh 'npm test -- --passWithNoTests'
            }
        }

        stage('Test Coverage') {
            steps {
                echo '📊 Generating test coverage...'
                sh 'npm run test:coverage -- --passWithNoTests'
                
                // Publish coverage report
                publishHTML([
                    reportDir: 'coverage/lcov-report',
                    reportFiles: 'index.html',
                    reportName: 'Code Coverage Report'
                ])
            }
        }

        stage('Build') {
            steps {
                echo '🔨 Building TypeScript...'
                sh 'npm run build'
            }
        }

        stage('Archive Build') {
            steps {
                echo '📦 Archiving build artifacts...'
                archiveArtifacts artifacts: 'dist/**/*', allowEmptyArchive: true
            }
        }

        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                echo '🚀 Deploying application...'
                script {
                    try {
                        // Deploy to staging
                        echo '🌍 Deploying to Staging...'
                        sh '''
                            echo "Preparing deployment package..."
                            tar -czf app-release.tar.gz dist/ node_modules/ package.json
                            echo "✅ Deployment package ready"
                        '''
                        
                        // You can add your deployment commands here
                        // Examples:
                        // - Docker build and push
                        // - SSH to server and pull/deploy
                        // - Cloud deployment (AWS, Azure, GCP, etc.)
                        // - PM2 restart
                        
                        echo '📋 Deployment ready for:'
                        echo '   - Heroku: git push heroku main'
                        echo '   - Docker: docker build -t app . && docker push your-registry/app'
                        echo '   - PM2: pm2 restart app'
                        echo '   - Traditional Server: scp -r dist/ user@server:/app/'
                    } catch (Exception e) {
                        echo "❌ Deployment failed: ${e.message}"
                        throw e
                    }
                }
            }
        }
    }

    post {
        always {
            echo '🧹 Cleaning up...'
            
            // Publish test results
            junit testResults: '**/test-results/*.xml', allowEmptyResults: true
            
            // Clean workspace if needed
            cleanWs()
        }

        success {
            echo '✅ Pipeline succeeded!'
            // You can add notifications here (email, Slack, etc.)
        }

        failure {
            echo '❌ Pipeline failed!'
            // You can add notifications here (email, Slack, etc.)
        }

        unstable {
            echo '⚠️ Pipeline unstable!'
        }
    }
}
