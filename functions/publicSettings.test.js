const test = require('node:test');
const assert = require('node:assert/strict');
const { filterCoordinatorSettings, filterPublicSettings } = require('./publicSettings');

test('public settings omit credentials and coordinator-only data', () => {
    const result = filterPublicSettings({
        campaignPhase: 'exchange',
        adminPassword: 'do-not-publish',
        admin2faSecret: 'do-not-publish',
        taskCompletions: { coordinator: {} }
    });

    assert.deepEqual(result, { campaignPhase: 'exchange' });
});

test('coordinator settings include task data but omit credentials', () => {
    const result = filterCoordinatorSettings({
        campaignPhase: 'exchange',
        taskCompletions: { coordinator: {} },
        adminPassword: 'do-not-publish',
        sara2faSecret: 'do-not-publish',
        coordinatorPermissions: { canChangeSettings: true }
    });

    assert.deepEqual(result, {
        campaignPhase: 'exchange',
        taskCompletions: { coordinator: {} }
    });
});
