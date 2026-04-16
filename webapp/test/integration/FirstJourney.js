sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheZC_PRD_COST_SHEETList.iSeeThisPage();
            Then.onTheZC_PRD_COST_SHEETList.onFilterBar().iCheckFilterField("Style ID");
            Then.onTheZC_PRD_COST_SHEETList.onFilterBar().iCheckFilterField("Style Color");
            Then.onTheZC_PRD_COST_SHEETList.onFilterBar().iCheckFilterField("Season");
            Then.onTheZC_PRD_COST_SHEETList.onFilterBar().iCheckFilterField("Category");
            Then.onTheZC_PRD_COST_SHEETList.onTable().iCheckColumns(4, {"styleid":{"header":"Style ID"},"style_color":{"header":"Style Color"},"season":{"header":"Season"},"category":{"header":"Category"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheZC_PRD_COST_SHEETList.onFilterBar().iExecuteSearch();
            
            Then.onTheZC_PRD_COST_SHEETList.onTable().iCheckRows();

            When.onTheZC_PRD_COST_SHEETList.onTable().iPressRow(0);
            Then.onTheZC_PRD_COST_SHEETObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});