const PUBLIC_SETTINGS_FIELDS = [
    'maintenance_mode',
    'maintenance_message',
    'is_exchange_active',
    'exchange_active',
    'material_exchange_enabled',
    'campaign_active',
    'campaignPhase',
    'booking_open',
    'is_booking_open',
    'material_booking_enabled',
    'material_booking_open',
    'booking_enabled',
    'allow_booking',
    'bookingOpen',
    'isBookingOpen',
    'bookingEnabled',
    'allowBooking',
    'allow_registration',
    'donation_form_frozen',
    'is_donation_frozen',
    'donationFormFrozen',
    'requestStatusFormEnabled',
    'bookingStartTime',
    'donationEndTime',
    'workdayEnabled',
    'workdayStart',
    'workdayEnd',
    'workdayNoticeAr',
    'workdayNoticeEn',
    'exchangeSuspendedMessageAr',
    'exchangeSuspendedMessageEn',
    'ahmadNameAr',
    'ahmadNameEn',
    'saraNameAr',
    'saraNameEn'
];

const COORDINATOR_SETTINGS_FIELDS = [
    ...PUBLIC_SETTINGS_FIELDS,
    'taskCompletions',
    'taskAutoDeleteHours',
    'coordinatorMaleTasks',
    'coordinatorFemaleTasks',
    'sharedCoordinatorTasks',
    'coordinatorMaleTasksV2',
    'coordinatorFemaleTasksV2',
    'sharedCoordinatorTasksV2'
];

function filterPublicSettings(data = {}) {
    return Object.fromEntries(
        PUBLIC_SETTINGS_FIELDS
            .filter((field) => Object.prototype.hasOwnProperty.call(data, field))
            .map((field) => [field, data[field]])
    );
}

function filterCoordinatorSettings(data = {}) {
    return Object.fromEntries(
        COORDINATOR_SETTINGS_FIELDS
            .filter((field) => Object.prototype.hasOwnProperty.call(data, field))
            .map((field) => [field, data[field]])
    );
}

async function syncPublicSettings(db) {
    const source = await db.doc('system_configs/global_settings').get();
    const publicTarget = db.doc('site_settings/public');
    const coordinatorTarget = db.doc('site_settings/coordinator');
    if (!source.exists) {
        await Promise.all([publicTarget.delete(), coordinatorTarget.delete()]);
        return;
    }

    const data = source.data();
    await Promise.all([
        publicTarget.set(filterPublicSettings(data)),
        coordinatorTarget.set(filterCoordinatorSettings(data))
    ]);
}

module.exports = { filterPublicSettings, filterCoordinatorSettings, syncPublicSettings };
