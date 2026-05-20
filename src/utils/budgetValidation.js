// 经费预算表验证规则
export const validateBudget = (tableData) => {
  const errors = [];

  // 辅助函数：根据简化名称查找表格行，支持完整格式的科目名称
  const findItemBySubjectName = (simpleName) => {
    // 科目名称映射：完整格式 -> 简化格式
    const subjectMapping = {
      '(一) 直接经费': '直接经费',
      '1.设备费': '设备费',
      '其中: 购置设备费': '购置设备费',
      '2.业务费': '业务费',
      '3.劳务费': '劳务费',
      '(二) 间接费用': '间接费用',
      '其中: 绩效支出': '绩效支出'
    };

    // 先尝试直接匹配简化名称
    let item = tableData.find((item) => item.预算科目名称 === simpleName);

    // 如果没找到，尝试匹配完整格式
    if (!item) {
      for (const [fullName, shortName] of Object.entries(subjectMapping)) {
        if (shortName === simpleName) {
          item = tableData.find((item) => item.预算科目名称 === fullName);
          break;
        }
      }
    }

    return item;
  };

  // 获取各项金额 - 总预算经费
  // const directCost = Number(
  //   findItemBySubjectName("直接经费")?.总预算经费 || 0
  // );
  // const equipmentCost = Number(
  //   findItemBySubjectName("设备费")?.总预算经费 || 0
  // );
  // const purchaseEquipmentCost = Number(
  //   findItemBySubjectName("购置设备费")?.总预算经费 || 0
  // );
  // const businessCost = Number(
  //   findItemBySubjectName("业务费")?.总预算经费 || 0
  // );
  // const laborCost = Number(
  //   findItemBySubjectName("劳务费")?.总预算经费 || 0
  // );
  // const indirectCost = Number(
  //   findItemBySubjectName("间接费用")?.总预算经费 || 0
  // );
  // const performanceCost = Number(
  //   findItemBySubjectName("绩效支出")?.总预算经费 || 0
  // );

  // 获取各项金额 - 拟申请省教育厅资助
  const directCostEdu = Number(
    findItemBySubjectName("直接经费")?.其中拟申请省教育厅资助 || 0
  );
  const equipmentCostEdu = Number(
    findItemBySubjectName("设备费")?.其中拟申请省教育厅资助 || 0
  );
  const purchaseEquipmentCostEdu = Number(
    findItemBySubjectName("购置设备费")?.其中拟申请省教育厅资助 || 0
  );
  const businessCostEdu = Number(
    findItemBySubjectName("业务费")?.其中拟申请省教育厅资助 || 0
  );
  const laborCostEdu = Number(
    findItemBySubjectName("劳务费")?.其中拟申请省教育厅资助 || 0
  );
  const indirectCostEdu = Number(
    findItemBySubjectName("间接费用")?.其中拟申请省教育厅资助 || 0
  );
  const performanceCostEdu = Number(
    findItemBySubjectName("绩效支出")?.其中拟申请省教育厅资助 || 0
  );

  // 获取各项金额 - 其他
  const directCostOther = Number(
    findItemBySubjectName("直接经费")?.其他 || 0
  );
  const equipmentCostOther = Number(
    findItemBySubjectName("设备费")?.其他 || 0
  );
  const purchaseEquipmentCostOther = Number(
    findItemBySubjectName("购置设备费")?.其他 || 0
  );
  const businessCostOther = Number(
    findItemBySubjectName("业务费")?.其他 || 0
  );
  const laborCostOther = Number(
    findItemBySubjectName("劳务费")?.其他 || 0
  );
  const indirectCostOther = Number(
    findItemBySubjectName("间接费用")?.其他 || 0
  );
  const performanceCostOther = Number(
    findItemBySubjectName("绩效支出")?.其他 || 0
  );

  // 1. 检查总预算经费
  // const sumDirectCosts = equipmentCost + businessCost + laborCost;
  // if (Math.abs(sumDirectCosts - directCost) > 0.01) {
  //   errors.push(
  //     "总预算经费：设备费、业务费和劳务费之和必须等于直接经费"
  //   );
  // }
  // else if (performanceCost > indirectCost) {
  //   errors.push(
  //     "总预算经费：绩效支出必须小于或等于间接费用"
  //   );
  // }
  // else if (purchaseEquipmentCost > equipmentCost) {
  //   errors.push(
  //     "总预算经费：购置设备费必须小于或等于设备费"
  //   );
  // }
  // 2. 检查拟申请省教育厅资助
   if (Math.abs(equipmentCostEdu + businessCostEdu + laborCostEdu - directCostEdu) > 0.01) {
    errors.push(
      // "拟申请省教育厅资助：设备费、业务费和劳务费之和必须等于直接经费"
      '其中申请省教育厅资助的直接经费应等于其中申请省教育厅资助的（设备费、业务费和劳务费）之和'
    );
  }
  else if (performanceCostEdu > indirectCostEdu) {
    errors.push(
      '其中申请省教育厅资助的绩效支出应小于或等于其中申请省教育厅资助的间接费用'
    );
  }
  else if (purchaseEquipmentCostEdu > equipmentCostEdu) {
    errors.push(
      '其中申请省教育厅资助的购置设备费应小于或等于其中申请省教育厅资助的设备费'
    );
  }
  // 3. 检查其他经费
  else if (Math.abs(equipmentCostOther + businessCostOther + laborCostOther - directCostOther) > 0.01) {
    errors.push(
      '其他经费的直接经费应等于其他经费的（设备费、业务费和劳务费）之和'
    );
  }
  else if (performanceCostOther > indirectCostOther) {
    errors.push(
      '其他经费的绩效支出应小于或等于其他经费的间接费用'
    );
  }
  else if (purchaseEquipmentCostOther > equipmentCostOther) {
    errors.push(
      '其他经费的购置设备费应小于或等于其他经费的设备费'
    );
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
