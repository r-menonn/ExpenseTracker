import express from 'express';
import { getExpenses, updateExpense, deleteExpense, getExpensebyID, createExpense } from '../controllers/expenseController.js';

const router = express.Router();

router.post('/', createExpense);
router.get('/', getExpenses);
router.get('/:id', getExpensebyID);
router.put('/:id', updateExpense);
router.delete('/:id', deleteExpense);

export default router;