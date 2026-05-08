sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zuifimp001/zfiplafondmonitor/test/integration/pages/ZC_FIMP001List",
	"zuifimp001/zfiplafondmonitor/test/integration/pages/ZC_FIMP001ObjectPage"
], function (JourneyRunner, ZC_FIMP001List, ZC_FIMP001ObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zuifimp001/zfiplafondmonitor') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_FIMP001List: ZC_FIMP001List,
			onTheZC_FIMP001ObjectPage: ZC_FIMP001ObjectPage
        },
        async: true
    });

    return runner;
});

