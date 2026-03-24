package com.isp.automation.domain.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "plans")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Plan {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private Integer speedMbps;
    
    @Column(nullable = false)
    private Double price;
    
    @Column(nullable = false)
    private Integer validityDays;
    
    @Column(nullable = false)
    private Boolean active;
}
