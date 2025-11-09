import {SETTINGS} from "../constants/commons.settings";
import { Types } from "mongoose";
import {createPlanRepo, getOptionsPlanRepo, getPagedPlanRepo} from "../data-access/plan.repo";
import {createPurchasedPlanRepo} from "../data-access/purchased-plan.repo";
const ObjectId = Types.ObjectId;

export const createPlanService = async (data: any) => {
    const dataSet = [
        {
            level: 1,
            title: "Demo",
            price: 0,
            period: SETTINGS.PLAN_PERIOD.WEEK,
            dailyLimit: 10,
            incomeRange: "10-20"
        },
        {
            level: 2,
            title: "Beginner",
            price: 500,
            period: SETTINGS.PLAN_PERIOD.UNLIMITED,
            dailyLimit: 30,
            incomeRange: "20-30"
        },
        {
            level: 3,
            title: "Starter Clicks",
            price: 2000,
            period: SETTINGS.PLAN_PERIOD.UNLIMITED,
            dailyLimit: 50,
            incomeRange: "60-80"
        },
        {
            level: 4,
            title: "Growth Booster",
            price: 6000,
            period: SETTINGS.PLAN_PERIOD.UNLIMITED,
            dailyLimit: 70,
            incomeRange: "120-160"
        },
        {
            level: 5,
            title: "Premium Reach",
            price: 9999,
            period: SETTINGS.PLAN_PERIOD.UNLIMITED,
            dailyLimit: 90,
            incomeRange: "180-220"
        },
        {
            level: 6,
            title: "Elite Engagement",
            price: 19999,
            period: SETTINGS.PLAN_PERIOD.UNLIMITED,
            dailyLimit: 110,
            incomeRange: "200-250"
        },
        {
            level: 7,
            title: "Mega Clicks",
            price: 39999,
            period: SETTINGS.PLAN_PERIOD.UNLIMITED,
            dailyLimit: 130,
            incomeRange: "300-360"
        },
        {
            level: 8,
            title: "Ultimate AdPower",
            price: 78425,
            period: SETTINGS.PLAN_PERIOD.UNLIMITED,
            dailyLimit: 150,
            incomeRange: "400-500"
        },
    ]
    try {
        for (const d of dataSet) {
            const plan: any = await createPlanRepo(d);
        }
        return {message: "Plan create successfully!"};

    } catch (e) {
        throw e;
    }
};

export const getPagedPlansService = async (data: any) => {
  try {
      return await getPagedPlanRepo(data)
  } catch (e) {
      throw e
  }
}
export const getOptionsPlansService = async () => {
  try {
      return await getOptionsPlanRepo()
  } catch (e) {
      throw e
  }
}

export const createPurchasedPlanService = async (userId, data) => {
  try {
      return await createPurchasedPlanRepo({
          customer: new ObjectId(userId),
          plan: new ObjectId(data.planId)
      })
  } catch (e) {
      throw e
  }
}
