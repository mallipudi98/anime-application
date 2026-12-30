pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Maven Verify') {
            steps { sh 'mvn -B clean verify' }
            post { always { junit 'target/surefire-reports/*.xml' } }
        }
        stage('Build Docker Image') {
            steps { sh 'docker build -t moonarc:' + env.BUILD_NUMBER + ' .' }
        }
    }
    post {
        success { archiveArtifacts artifacts: 'target/*.war', fingerprint: true }
    }
}
