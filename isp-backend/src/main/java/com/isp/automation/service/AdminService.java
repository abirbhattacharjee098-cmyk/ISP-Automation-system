package com.isp.automation.service;

import com.isp.automation.domain.entity.Admin;
import com.isp.automation.domain.enums.Role;
import com.isp.automation.exception.ResourceNotFoundException;
import com.isp.automation.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminService {
    
    private final AdminRepository adminRepository;

    public Admin createAdmin(Admin admin) {
        if (admin.getRole() == null) admin.setRole(Role.ADMIN);
        return adminRepository.save(admin);
    }
    
    public Admin getAdminByUsername(String username) {
        return adminRepository.findByUsername(username)
            .orElseThrow(() -> new ResourceNotFoundException("Admin not found with username: " + username));
    }

    public List<Admin> getAllAdmins() {
        return adminRepository.findAll();
    }
}
