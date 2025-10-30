function InitExternEval() 
    {
		console.log("InitExternEval");
       
    }
	
	function TakeReward()
	{
		
	}
	
	function RewardErrorHandled()
	{
		
	}
	

		
		function ExternEval() 
		{
			console.log("ExternEval");
		}
		
		function PreloadRewarded() 
		{
			
		}
		
		function ShowRewarded() 
		{
			
		}
		
		function isMobile() { return ('ontouchstart' in document.documentElement); }
		
		function OpenLink()
		{
			
		}
	
		window.adRunning = 0;
		window.adReward = 0;
		window.rewardError = 0;
		window.canReward = 0;
		
		window.callTime = 0;
		window.adPlatform = 5;
		
	


const scriptsInEvents = {

	async Menu_sheet_Event1_Act1(runtime, localVars)
	{
		runtime.globalVars.Input=navigator.maxTouchPoints > 0 ? "Touch" : "Keyboard" ;
	},

	async Menu_sheet_Event5_Act1(runtime, localVars)
	{
		InitExternEval();
	},

	async Menu_sheet_Event6_Act1(runtime, localVars)
	{
		ExternEval();
	},

	async Garage_sheet_Event9_Act4(runtime, localVars)
	{
		ShowRewarded();
	},

	async Garage_sheet_Event10_Act1(runtime, localVars)
	{
		TakeReward();
	},

	async Ads_Event1_Act1(runtime, localVars)
	{
		runtime.globalVars.adActive = window.adRunning;
	},

	async Ads_Event1_Act2(runtime, localVars)
	{
		runtime.globalVars.Ads = window.adRunning;
	},

	async Ads_Event1_Act3(runtime, localVars)
	{
		runtime.globalVars.adReward = window.adReward;
	},

	async Ads_Event1_Act4(runtime, localVars)
	{
		runtime.globalVars.canReward = window.canReward;
	},

	async Ads_Event6_Act1(runtime, localVars)
	{
		console.log("Pressed K");
		window.adRunning = 1;
	},

	async Ads_Event7_Act1(runtime, localVars)
	{
		console.log("Pressed L");
		window.adRunning = 0;
	},

	async Carshop_sheet_Event6_Act4(runtime, localVars)
	{
		ShowRewarded();
	},

	async Carshop_sheet_Event7_Act1(runtime, localVars)
	{
		TakeReward();
	}

};

self.C3.ScriptsInEvents = scriptsInEvents;

