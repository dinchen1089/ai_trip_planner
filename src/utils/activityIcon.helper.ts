  const getActivityIcon = (type: string) => {
    switch(type) {
      case 'food': return 'fast-food';
      case 'activity': return 'camera';
      case 'transport': return 'bus';
      case 'accommodation': return 'bed';
      default: return 'location';
    }
  };

   const getActivityColor = (type: string) => {
    switch(type) {
      case 'food': return '#F97316'; // Orange
      case 'activity': return '#3B82F6'; // Blue
      case 'transport': return '#64748B'; // Slate
      case 'accommodation': return '#6366F1'; // Indigo
      default: return '#010101ff';  
    }
  };


  export {
    getActivityColor,
    getActivityIcon
  }
