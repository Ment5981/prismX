# Railway / 任意容器：根目录选 backend，或设置 Dockerfile 路径为此文件
FROM eclipse-temurin:21-jdk-jammy

WORKDIR /app

ARG SQLITE_JDBC_VERSION=3.47.1.0
ARG SLF4J_VERSION=2.0.16

RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates \
    && rm -rf /var/lib/apt/lists/* \
    && curl -fsSL -o sqlite-jdbc.jar "https://repo1.maven.org/maven2/org/xerial/sqlite-jdbc/${SQLITE_JDBC_VERSION}/sqlite-jdbc-${SQLITE_JDBC_VERSION}.jar" \
    && curl -fsSL -o slf4j-api.jar "https://repo1.maven.org/maven2/org/slf4j/slf4j-api/${SLF4J_VERSION}/slf4j-api-${SLF4J_VERSION}.jar"

COPY Main.java ./
RUN javac -encoding UTF-8 -cp sqlite-jdbc.jar Main.java

ENV PORT=8080
EXPOSE 8080

CMD ["sh", "-c", "exec java -cp \".:sqlite-jdbc.jar:slf4j-api.jar\" Main"]
