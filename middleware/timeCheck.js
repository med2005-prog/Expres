const timeCheck = (req, res, next) => {
    const date = new Date();
    const day = date.getDay(); // 0 (Sunday) to 6 (Saturday)
    const hour = date.getHours(); // 0 to 23

    // Working hours: Monday to Friday (1-5), 9:00 to 17:00
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next();
    } else {
        res.render('error', {
            title: 'Closed',
            message: 'Our services are only available during working hours (Monday to Friday, from 9 AM to 5 PM).'
        });
    }
};

module.exports = timeCheck;
