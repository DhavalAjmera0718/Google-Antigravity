@echo off
set "JAVA_HOME=C:\Program Files\Java\jdk-21"
echo Setting JAVA_HOME to %JAVA_HOME%
call .\mvnw.cmd spring-boot:run
pause
