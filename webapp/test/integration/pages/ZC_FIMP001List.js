sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zuifimp001.zfiplafondmonitor',
            componentId: 'ZC_FIMP001List',
            contextPath: '/ZC_FIMP001'
        },
        CustomPageDefinitions
    );
});