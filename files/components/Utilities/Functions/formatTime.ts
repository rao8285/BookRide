const formatTime = (hours: number): string => {
  if (hours < 1) {
    // Convert hours to minutes if less than 1 hour
    const minutes = Math.ceil(hours * 60);
    return `${minutes} min `;
  } else {
    // Format time in hours and minutes
    const wholeHours = Math.floor(hours);
    const remainingMinutes = Math.ceil((hours - wholeHours) * 60);
    return `${wholeHours} hr ${
      remainingMinutes > 0 ? `${remainingMinutes} min` : ''
    } `;
  }
};

export default formatTime;
