pipeline {

    agent any

    tools {
        nodejs 'NodeJS'
    }

    environment {
        AWS_REGION    = 'ap-south-1'
        S3_BUCKET     = 'frontd1-frontend-porchelvan'
        CLOUDFRONT_ID = 'E2YUXO4I47OT3F'
    }

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                    url:    'https://github.com/porchelvan33/Frontd1.git'
            }
        }

        stage('Install') {
            steps {
                dir('frontend') {
                    sh 'npm ci'
                }
            }
        }

        stage('SonarQube') {
            steps {
                dir('frontend') {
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
                dir('frontend') {
                    sh 'npm run build'
                }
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

                    dir('frontend') {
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
