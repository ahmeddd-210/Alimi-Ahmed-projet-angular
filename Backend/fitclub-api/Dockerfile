# ---------- Étape 1 : compilation avec Maven ----------
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app

# On copie d'abord le pom.xml : les dépendances sont mises en cache
COPY pom.xml .
RUN mvn -B dependency:go-offline

COPY src ./src
# -DskipTests : le test généré par défaut a besoin d'une base de données
RUN mvn -B -DskipTests package

# ---------- Étape 2 : image d'exécution légère (JRE seul) ----------
FROM eclipse-temurin:17-jre
WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]