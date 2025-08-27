import { Parcel } from "../parcel/parcel.model";
import { User } from "../user/user.model";



const getAdminStats = async () => {
    const [users, parcels] = await Promise.all([
      User.find({}),
      Parcel.find({})
    ]);

    const totalUsers = users.length;
    const totalParcels = parcels.length;

    const activeUsers = users.filter((u) => u.isActive === "ACTIVE" && !u.isDeleted).length;
    const blockedUsers = users.filter((u) => u.isActive === "BLOCKED").length;

    const pendingParcels = parcels.filter((p) => p.status === "PENDING").length;
    const inTransitParcels = parcels.filter((p) => 
      p.status === "IN_TRANSIT" || p.status === "OUT_FOR_DELIVERY"
    ).length;
    const deliveredParcels = parcels.filter((p) => p.status === "DELIVERED").length;
    const cancelledParcels = parcels.filter((p) => p.status === "CANCELLED").length;

    const totalRevenue = parcels.reduce((sum, p) => sum + (p.cost || 0), 0);

    // Mock calculations – later you can calculate from timestamps/statusHistory
    const averageDeliveryTime = 2.5; 
    const deliverySuccessRate = deliveredParcels > 0 
      ? ((deliveredParcels / (deliveredParcels + cancelledParcels)) * 100).toFixed(2) 
      : 0;
    const monthlyGrowth = 12.5;

    return {
      totalUsers,
      totalParcels,
      activeUsers,
      blockedUsers,
      pendingParcels,
      inTransitParcels,
      deliveredParcels,
      cancelledParcels,
      totalRevenue,
      averageDeliveryTime,
      deliverySuccessRate,
      monthlyGrowth,
    }
};

export const StatsService = {

    getAdminStats,

};
