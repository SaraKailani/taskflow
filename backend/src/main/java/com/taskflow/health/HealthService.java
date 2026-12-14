package com.taskflow.health;

import org.springframework.stereotype.Service;

@Service
public class HealthService {

  public HealthResponse getHealth() {
      return new HealthResponse("UP", "TaskFlow", "1.0.0");
    }
}
