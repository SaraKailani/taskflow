package com.taskflow.health;
// Class representing the health response of the application

public record HealthResponse(
  String status,
  String application,
  String version
) {}
