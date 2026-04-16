sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zprdcostsheet.zprdcostsheet',
            componentId: 'ZC_PRD_COST_SHEETList',
            contextPath: '/ZC_PRD_COST_SHEET'
        },
        CustomPageDefinitions
    );
});