FROM maven:3.9.11-eclipse-temurin-21 AS build
WORKDIR /workspace

COPY pom.xml .
COPY backend backend
RUN mvn -B -ntp -pl backend/api -am -DskipTests clean package

FROM eclipse-temurin:21-jre
WORKDIR /app
RUN useradd --system --uid 10001 --create-home appuser
COPY --from=build /workspace/backend/api/target/mmma-api.jar /app/mmma-api.jar
USER appuser
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/mmma-api.jar"]
