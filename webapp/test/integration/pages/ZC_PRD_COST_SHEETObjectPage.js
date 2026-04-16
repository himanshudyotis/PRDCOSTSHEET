sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'zprdcostsheet.zprdcostsheet',
            componentId: 'ZC_PRD_COST_SHEETObjectPage',
            contextPath: '/ZC_PRD_COST_SHEET'
        },
        CustomPageDefinitions
    );
});