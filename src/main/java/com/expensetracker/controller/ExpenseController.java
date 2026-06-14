package com.expensetracker.controller;

import com.expensetracker.dto.ExpenseDTO;
import com.expensetracker.service.ExpenseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Collections;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ExpenseController {

    private final ExpenseService expenseService;

    // POST /api/expenses -> Add Expense
    @PostMapping
    public ResponseEntity<ExpenseDTO> addExpense(@Valid @RequestBody ExpenseDTO expenseDTO) {
        ExpenseDTO createdExpense = expenseService.addExpense(expenseDTO);
        return new ResponseEntity<>(createdExpense, HttpStatus.CREATED);
    }

    // GET /api/expenses -> View All Expenses
    @GetMapping
    public ResponseEntity<List<ExpenseDTO>> getAllExpenses() {
        List<ExpenseDTO> expenses = expenseService.getAllExpenses();
        return ResponseEntity.ok(expenses);
    }

    // GET /api/expenses/{id} -> Retrieve an expense by ID
    @GetMapping("/{id}")
    public ResponseEntity<ExpenseDTO> getExpenseById(@PathVariable Long id) {
        ExpenseDTO expense = expenseService.getExpenseById(id);
        return ResponseEntity.ok(expense);
    }

    // PUT /api/expenses/{id} -> Update an expense
    @PutMapping("/{id}")
    public ResponseEntity<ExpenseDTO> updateExpense(@PathVariable Long id, @Valid @RequestBody ExpenseDTO expenseDTO) {
        ExpenseDTO updatedExpense = expenseService.updateExpense(id, expenseDTO);
        return ResponseEntity.ok(updatedExpense);
    }

    // DELETE /api/expenses/{id} -> Delete an expense
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Long id) {
        expenseService.deleteExpense(id);
        return ResponseEntity.noContent().build();
    }

    // GET /api/expenses/category/{category} -> Get expenses by category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<ExpenseDTO>> getExpensesByCategory(@PathVariable String category) {
        List<ExpenseDTO> expenses = expenseService.getExpensesByCategory(category);
        return ResponseEntity.ok(expenses);
    }

    // GET /api/expenses/date-range?startDate=&endDate= -> Get expenses within a date range
    @GetMapping("/date-range")
    public ResponseEntity<List<ExpenseDTO>> getExpensesByDateRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        List<ExpenseDTO> expenses = expenseService.getExpensesByDateRange(startDate, endDate);
        return ResponseEntity.ok(expenses);
    }

    // GET /api/expenses/summary -> Get total expenses
    @GetMapping("/summary")
    public ResponseEntity<Map<String, BigDecimal>> getTotalExpenses() {
        BigDecimal total = expenseService.getTotalExpenses();
        return ResponseEntity.ok(Collections.singletonMap("total", total));
    }

    // GET /api/expenses/summary/category -> Get total expenses by category
    @GetMapping("/summary/category")
    public ResponseEntity<Map<String, BigDecimal>> getTotalExpensesByCategory() {
        Map<String, BigDecimal> summary = expenseService.getTotalExpensesByCategory();
        return ResponseEntity.ok(summary);
    }

    // GET /api/expenses/summary/monthly -> Monthly expense summary
    @GetMapping("/summary/monthly")
    public ResponseEntity<Map<String, BigDecimal>> getMonthlyExpensesSummary() {
        Map<String, BigDecimal> summary = expenseService.getMonthlyExpensesSummary();
        return ResponseEntity.ok(summary);
    }
}
