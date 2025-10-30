sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("activityone.controller.activityone", {
        onInit() {
        },
         onPress: function() {
        MessageToast.show(" Save Button Pressed");
        },

        onClear: function() {

        this.byId("inpName").setValue("");
        this.byId("inpstreet").setValue("");
        this.byId("inpNo").setValue("");
        this.byId("inpzip").setValue("");
        this.byId("inpcity").setValue("");
        this.byId("countrySelect").setSelectedKey("");
        MessageToast.show("All text cleared");
        }   
    });
});