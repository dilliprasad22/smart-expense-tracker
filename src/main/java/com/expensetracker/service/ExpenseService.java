package com.expensetracker.service;

import com.expensetracker.dto.ExpenseDTO;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public interface ExpenseService {
    ExpenseDTO addExpense(ExpenseDTO expenseDTO);
    List<ExpenseDTO> getAllExpenses();
    ExpenseDTO getExpenseById(Long id);
    ExpenseDTO updateExpense(Long id, ExpenseDTO expenseDTO);
    void deleteExpense(Long id);
    List<ExpenseDTO> getExpensesByCategory(String category);
    List<ExpenseDTO> getExpensesByDateRange(LocalDate startDate, LocalDate endDate);
    BigDecimal getTotalExpenses();
    Map<String, BigDecimal> getTotalExpensesByCategory();
    Map<String, BigDecimal> getMonthlyExpensesSummary();
}
