import { useEffect, useMemo, useState } from "react";
import {
  fetchAllGoldPrices,
  getLatestUpdateTime,
} from "../services/goldService";

// Custom hook quản lý dữ liệu + filter/sort theo yêu cầu
export const useGoldPrices = (filterOptions) => {
  const [allPrices, setAllPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadGoldPrices = async () => {
      try {
        setLoading(true);
        const data = await fetchAllGoldPrices();
        setAllPrices(data);
        setError(null);
      } catch (err) {
        console.error("Error loading gold prices:", err);
        setError("Không thể tải dữ liệu giá vàng. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };
    loadGoldPrices();
  }, []);

  // Lọc + Sắp xếp theo reference item (9999 cho vàng, 1KG_BAC_999 cho bạc)
  const displayedPrices = useMemo(() => {
    // 1) Lọc theo loại
    const filtered = allPrices
      .map((vendor) => ({
        ...vendor,
        items: vendor.items.filter((item) => {
          const itemType = item.TYPE?.toUpperCase();
          if (filterOptions.type === "gold")
            return itemType === "VANG" || itemType === "GOLD";
          if (filterOptions.type === "silver")
            return itemType === "BAC" || itemType === "SILVER";
          return true;
        }),
      }))
      .filter((v) => v.items.length > 0);

    const getReferenceItem = (vendor) => {
      const refPurity =
        filterOptions.type === "silver" ? "1KG_BAC_999" : "9999";
      return vendor.items.find((it) => it.purity === refPurity) || null;
    };

    if (!filterOptions.sortBy) return filtered;

    const sign = filterOptions.sortOrder === "asc" ? 1 : -1;
    const sorted = [...filtered].sort((a, b) => {
      if (filterOptions.sortBy === "reputation") {
        const ar = Number(a.do_uy_tin ?? 0);
        const br = Number(b.do_uy_tin ?? 0);
        // Reputation cố định desc (Cao -> Thấp)
        return br - ar;
      }

      const aRef = getReferenceItem(a);
      const bRef = getReferenceItem(b);
      if (!aRef && !bRef) return 0;
      if (!aRef) return 1;
      if (!bRef) return -1;

      const aVal = filterOptions.sortBy === "buyPrice" ? aRef.buy : aRef.sell;
      const bVal = filterOptions.sortBy === "buyPrice" ? bRef.buy : bRef.sell;

      if (aVal == null && bVal == null) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;
      return (aVal - bVal) * sign;
    });

    return sorted;
  }, [allPrices, filterOptions]);

  const lastUpdated = useMemo(
    () => getLatestUpdateTime(allPrices),
    [allPrices]
  );

  return { loading, error, displayedPrices, lastUpdated };
};
