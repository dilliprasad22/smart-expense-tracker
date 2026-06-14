package com.expensetracker.service.impl;

import com.expensetracker.dto.ExpenseDTO;
import com.expensetracker.entity.Expense;
import com.expensetracker.entity.User;
import com.expensetracker.exception.ResourceNotFoundException;
import com.expensetracker.repository.ExpenseRepository;
import com.expensetracker.service.ExpenseService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExpenseServiceImpl implements ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final com.expensetracker.repository.UserRepository userRepository;

    private User getCurrentUser() {
        org.springframework.security.core.Authentication authentication = 
                org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new org.springframework.security.access.AccessDeniedException("User is not authenticated");
        }
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    @Override
    public ExpenseDTO addExpense(ExpenseDTO expenseDTO) {
        User currentUser = getCurrentUser();
        Expense expense = convertToEntity(expenseDTO);
        expense.setUser(currentUser);
        Expense savedExpense = expenseRepository.save(expense);
        return convertToDto(savedExpense);
    }

    @Override
    public List<ExpenseDTO> getAllExpenses() {
        User currentUser = getCurrentUser();
        return expenseRepository.findByUserId(currentUser.getId()).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public ExpenseDTO getExpenseById(Long id) {
        User currentUser = getCurrentUser();
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + id));
        if (!expense.getUser().getId().equals(currentUser.getId())) {
            throw new org.springframework.security.access.AccessDeniedException("You are not authorized to view this expense");
        }
        return convertToDto(expense);
    }

    @Override
    public ExpenseDTO updateExpense(Long id, ExpenseDTO expenseDTO) {
        User currentUser = getCurrentUser();
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + id));
        if (!expense.getUser().getId().equals(currentUser.getId())) {
            throw new org.springframework.security.access.AccessDeniedException("You are not authorized to update this expense");
        }
        
        expense.setTitle(expenseDTO.getTitle());
        expense.setAmount(expenseDTO.getAmount());
        expense.setCategory(expenseDTO.getCategory());
        expense.setDescription(expenseDTO.getDescription());
        expense.setExpenseDate(expenseDTO.getExpenseDate());
        
        Expense updatedExpense = expenseRepository.save(expense);
        return convertToDto(updatedExpense);
    }

    @Override
    public void deleteExpense(Long id) {
        User currentUser = getCurrentUser();
        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Expense not found with id: " + id));
        if (!expense.getUser().getId().equals(currentUser.getId())) {
            throw new org.springframework.security.access.AccessDeniedException("You are not authorized to delete this expense");
        }
        expenseRepository.delete(expense);
    }

    @Override
    public List<ExpenseDTO> getExpensesByCategory(String category) {
        User currentUser = getCurrentUser();
        return expenseRepository.findByUserIdAndCategoryIgnoreCase(currentUser.getId(), category).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ExpenseDTO> getExpensesByDateRange(LocalDate startDate, LocalDate endDate) {
        User currentUser = getCurrentUser();
        return expenseRepository.findByUserIdAndExpenseDateBetween(currentUser.getId(), startDate, endDate).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public BigDecimal getTotalExpenses() {
        User currentUser = getCurrentUser();
        return expenseRepository.findByUserId(currentUser.getId()).stream()
                .map(Expense::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    @Override
    public Map<String, BigDecimal> getTotalExpensesByCategory() {
        User currentUser = getCurrentUser();
        return expenseRepository.findByUserId(currentUser.getId()).stream()
                .collect(Collectors.groupingBy(
                        Expense::getCategory,
                        Collectors.mapping(Expense::getAmount, Collectors.reducing(BigDecimal.ZERO, BigDecimal::add))
                ));
    }

    @Override
    public Map<String, BigDecimal> getMonthlyExpensesSummary() {
        User currentUser = getCurrentUser();
        return expenseRepository.findByUserId(currentUser.getId()).stream()
                .collect(Collectors.groupingBy(
                        e -> e.getExpenseDate().getYear() + "-" + String.format("%02d", e.getExpenseDate().getMonthValue()),
                        Collectors.mapping(Expense::getAmount, Collectors.reducing(BigDecimal.ZERO, BigDecimal::add))
                ));
    }

    // Helper method to convert DTO to Entity
    private Expense convertToEntity(ExpenseDTO dto) {
        return Expense.builder()
                .id(dto.getId())
                .title(dto.getTitle())
                .amount(dto.getAmount())
                .category(dto.getCategory())
                .description(dto.getDescription())
                .expenseDate(dto.getExpenseDate())
                .build();
    }

    // Helper method to convert Entity to DTO
    private ExpenseDTO convertToDto(Expense entity) {
        return ExpenseDTO.builder()
                .id(entity.getId())
                .title(entity.getTitle())
                .amount(entity.getAmount())
                .category(entity.getCategory())
                .description(entity.getDescription())
                .expenseDate(entity.getExpenseDate())
                .build();
    }
}
