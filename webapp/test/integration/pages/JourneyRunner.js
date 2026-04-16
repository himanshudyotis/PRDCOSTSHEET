sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zprdcostsheet/zprdcostsheet/test/integration/pages/ZC_PRD_COST_SHEETList",
	"zprdcostsheet/zprdcostsheet/test/integration/pages/ZC_PRD_COST_SHEETObjectPage"
], function (JourneyRunner, ZC_PRD_COST_SHEETList, ZC_PRD_COST_SHEETObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zprdcostsheet/zprdcostsheet') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_PRD_COST_SHEETList: ZC_PRD_COST_SHEETList,
			onTheZC_PRD_COST_SHEETObjectPage: ZC_PRD_COST_SHEETObjectPage
        },
        async: true
    });

    return runner;
});

