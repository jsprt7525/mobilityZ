export function generateNextOptions(selectedTime: any, gap: any) {
    // create end time options dynamically
    const [time, period] = selectedTime.split(' ');
    const [hours, minutes] = time.split(':').map((str: any) => parseInt(str));
    let selectedMinutes = (hours % 12) * 60 + minutes;

    if (period === 'PM') {
        selectedMinutes += 12 * 60;
    }
    const gapMinutes = parseInt(gap);
    const nextOptions = [];
    let currentMinutes = selectedMinutes + gapMinutes;
    while (currentMinutes <= 24 * 60) {
        let hours = Math.floor(currentMinutes / 60);
        const minutes = currentMinutes % 60;

        let period = 'AM';
        if (hours >= 12 && hours < 24) {
            period = 'PM';
        }
        if (hours === 0) {
            hours = 12;
        } else if (hours > 12) {
            hours -= 12;
        }
        const formattedHours = String(hours).padStart(2, '0');
        const formattedMinutes = String(minutes).padStart(2, '0');
        nextOptions.push(`${formattedHours}:${formattedMinutes} ${period}`);
        currentMinutes += gapMinutes;
    }
    return nextOptions;
}