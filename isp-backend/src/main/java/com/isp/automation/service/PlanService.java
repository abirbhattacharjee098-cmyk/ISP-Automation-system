package com.isp.automation.service;

import com.isp.automation.domain.entity.Plan;
import com.isp.automation.exception.ResourceNotFoundException;
import com.isp.automation.repository.PlanRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PlanService {
    
    private final PlanRepository planRepository;

    public Plan createPlan(Plan plan) {
        plan.setActive(true);
        return planRepository.save(plan);
    }

    public Plan updatePlan(Long id, Plan planDetails) {
        Plan plan = planRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Plan not found: " + id));
        plan.setName(planDetails.getName());
        plan.setPrice(planDetails.getPrice());
        plan.setSpeedMbps(planDetails.getSpeedMbps());
        plan.setValidityDays(planDetails.getValidityDays());
        plan.setActive(planDetails.getActive());
        return planRepository.save(plan);
    }

    public List<Plan> getAllPlans() {
        return planRepository.findAll();
    }
    
    public List<Plan> getActivePlans() {
        return planRepository.findByActiveTrue();
    }
    
    public void deletePlan(Long id) {
        planRepository.deleteById(id);
    }
}
