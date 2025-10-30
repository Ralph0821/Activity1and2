/*global QUnit*/

sap.ui.define([
	"activityone/controller/activityone.controller"
], function (Controller) {
	"use strict";

	QUnit.module("activityone Controller");

	QUnit.test("I should test the activityone controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
