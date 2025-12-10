import Expense from '../models/Expense.js';

export const createExpense = async (req, res) => {
    try {
        const expense = new Expense({ title: req.body.title });
        await expense.save();
        res.status(201).json(expense);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
}

export const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find();
        res.status(200).json(expenses);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
}

export const updateExpense = async (req, res) => {
    try {
        const expense = await Expense.findbyIdAndUpdate(req.params.id);
        if (!expense) {
            return res.status(404).json({ error: "Expense not found" });
        }
        res.status(200).json(expense);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
}

export const getExpensebyID = async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);
        if (!expense) {
            return res.status(404).json({ error: "Expense not found" });
        }
        res.status(200).json(expense);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
}

export const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);
        if (!expense) {
            return res.status(404).json({ error: "Expense not found" });
        }
        res.status(200).json({ message: "Expense deleted successfully" });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
}