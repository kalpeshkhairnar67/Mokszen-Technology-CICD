pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '20'))
    }

    triggers {
        githubPush()
    }

    environment {
        COMPOSE_PROJECT_NAME = 'mokszen'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh 'git rev-parse --short HEAD'
            }
        }

        stage('Preflight') {
            steps {
                sh '''
                    test -f /opt/mokszen/.env || {
                      echo "Missing /opt/mokszen/.env. Create it on the EC2 host using .env.example."
                      exit 1
                    }
                    cp /opt/mokszen/.env .env
                    docker --version
                    docker compose version
                    docker compose config --quiet
                '''
            }
        }

        stage('Build Images') {
            steps {
                sh 'docker compose build --pull'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker compose up -d --remove-orphans
                    docker compose ps
                '''
            }
        }

        stage('Smoke Test') {
            steps {
                sh '''
                    set -eu
                    for attempt in $(seq 1 30); do
                      if curl --fail --silent http://127.0.0.1:8081/ >/dev/null; then
                        echo "Frontend is responding."
                        exit 0
                      fi
                      sleep 5
                    done
                    echo "Frontend did not become healthy. Recent logs:"
                    docker compose logs --tail=100
                    exit 1
                '''
            }
        }
    }

    post {
        always {
            sh 'rm -f .env || true'
        }
        success {
            echo 'MoksZen deployment completed.'
        }
        failure {
            echo 'Deployment failed. Review the stage logs and docker compose logs.'
        }
    }
}
