pipeline {

    agent any

    tools {
        nodejs 'NodeJS'
    }

    environment {
        AWS_REGION    = 'ap-south-1'
        S3_BUCKET     = 'selvan-bucket-2026'
        CLOUDFRONT_ID = 'E1YPZ3DNYU16VI'
    }

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                    url:    'https://github.com/kirubakaran2212/Assessment-Frontend'
            }
        }

        stage('Install') {
            steps {
                    sh 'npm ci'
                }
        }

        stage('SonarQube') {
            steps {
                    withSonarQubeEnv('SonarQube') {
                        script {
                            def scanner = tool 'SonarScanner'
                            sh """
                                ${scanner}/bin/sonar-scanner \\
                                -Dsonar.projectKey=frontd1-frontend \\
                                -Dsonar.sources=. \\
                                -Dsonar.exclusions=node_modules/**,dist/**
                            """
                        }
                    }
            }
        }

        stage('Quality Gate') {
            steps {
                timeout(time: 10, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        stage('Build') {
            steps {
                    sh 'npm run build'
            }
        }

        stage('Deploy') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId:  'aws-credentials',
                        usernameVariable: 'AWS_ACCESS_KEY_ID',
                        passwordVariable: 'AWS_SECRET_ACCESS_KEY'
                    )
                ]) {

                    script {
                        sh '''
                            aws s3 sync dist/ s3://$S3_BUCKET/ \\
                            --delete \\
                            --region $AWS_REGION
                        '''
                    }

                    sh '''
                        aws cloudfront create-invalidation \\
                        --distribution-id $CLOUDFRONT_ID \\
                        --paths "/*"
                    '''
                }
            }
        }
    }

    post {
        success {
            echo '================================='
            echo 'DEPLOYMENT SUCCESSFUL'
            echo 'Frontend updated successfully!'
            echo '================================='
        }

        failure {
            echo '================================='
            echo 'DEPLOYMENT FAILED'
            echo 'Check Jenkins Console Output.'
            echo '================================='
        }
    }
}   
