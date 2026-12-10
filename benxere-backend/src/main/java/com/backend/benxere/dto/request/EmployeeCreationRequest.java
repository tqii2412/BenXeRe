package com.backend.benxere.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;
import lombok.ToString;
import java.time.LocalTime;

@Data
public class EmployeeCreationRequest {
    @NotBlank
    @Size(min = 8)
    @ToString.Exclude
    private String password;
    private String firstName;
    private String lastName;
    private String phoneNumber;
    private String roleId;
    private LocalTime workStartTime;
    private LocalTime workEndTime;
}
