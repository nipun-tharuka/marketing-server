import {
    getDepositAmountRepo,
    getIncomeAmountRepo,
    getWithdrawAmountRepo
} from "../data-access/dashboard.repo";


export const getBalanceAmountService = async (userId: any) => {
    try {
        // return await getBalanceAmountRepo(userId)
        const income = (await getIncomeAmountRepo(userId))[0]
        const withdraw = (await getWithdrawAmountRepo(userId))[0]
        return {totalAmount: income.totalAmount - withdraw.totalAmount}
    } catch (e) {
        throw e
    }
}
export const getIncomeAmountService = async (userId: any) => {
    try {
        const totalAmount = (await getIncomeAmountRepo(userId))[0].totalAmount
        return {totalAmount}
    } catch (e) {
        throw e
    }
}
export const getWithdrawAmountService = async (userId: any) => {
    try {
        const totalAmount = (await getWithdrawAmountRepo(userId))[0].totalAmount
        return {totalAmount}
    } catch (e) {
        throw e
    }
}
export const getDepositAmountService = async (userId: any) => {
    try {
        const totalAmount = (await getDepositAmountRepo(userId))[0].totalAmount
        return {totalAmount}
    } catch (e) {
        throw e
    }
}
