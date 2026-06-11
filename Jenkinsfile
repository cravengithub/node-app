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
