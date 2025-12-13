package com.reducer.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "User_Data")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private String email;

    @Column(name = "password", length = 255, nullable = false)
    private String password;

    private String username;

    private String role = "Role_USER";
}
