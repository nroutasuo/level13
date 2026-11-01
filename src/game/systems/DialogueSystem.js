// A system that updates the player's resource storage capacity based on their currently equipped bag
define([
	'ash',
	'game/GlobalSignals',
	'game/GameGlobals',
	'game/constants/GameConstants',
	'game/constants/DialogueConstants',
	'game/constants/ExplorerConstants',
	'game/constants/StoryConstants',
    'game/nodes/player/DialogueNode',
	'game/components/player/DialogueComponent'
], function (Ash, GlobalSignals, GameGlobals, GameConstants, DialogueConstants, ExplorerConstants, StoryConstants, DialogueNode, DialogueComponent) {
	
	let DialogueSystem = Ash.System.extend({

		context: "DialogueSystem",

        dialogueNodes: null,

		addToEngine: function (engine) {
			this.engine = engine;
            
			this.dialogueNodes = engine.getNodeList(DialogueNode);
			this.dialogueNodes.nodeAdded.add(this.onDialogueNodeAdded, this);

			GlobalSignals.add(this, GlobalSignals.triggerDialogueSignal, this.onTriggerDialogue);
		},

		removeFromEngine: function (engine) {
            this.engine = null;

			this.dialogueNodes.nodeAdded.remove(this.onDialogueNodeAdded, this);
            this.dialogueNodes = null;
		},

		update: function () {
			if (this.dialogueNodes && this.dialogueNodes.head) {
				this.updateActiveDialogue();
			} else {
				this.updatePendingDialogues();
			}
		},

		updateActiveDialogue: function () {
			if (!this.dialogueNodes.head) return;
			
			let dialogueComponent = this.dialogueNodes.head.dialogue;

			if (dialogueComponent.pendingSelectionID) {
				this.selectPendingOption();
				return;
			}

			if (dialogueComponent.isEnded) {
				this.endDialogue();
				return;
			}
		},

		updatePendingDialogues: function () {			
			let pendingDialogues = GameGlobals.gameState.pendingDialogues;
			for (let i = 0; i < pendingDialogues.length; i++) {
				let pendingDialogue = pendingDialogues[i]; 
				if (this.tryTriggerPendingDialogue(pendingDialogue)) {
					GameGlobals.gameState.pendingDialogues.splice(i, 1);
					return;
				}
			}
		},

		tryTriggerPendingDialogue: function (pendingDialogueVO) {
			// TODO formalize

			let owner = pendingDialogueVO.owner;
			
			switch (owner) {
				case "explorer":
					return this.tryTriggerPendingExplorerDialogue(pendingDialogueVO.storyTag);
				default:
					log.w("unknown owner for pending dialogue: " + owner);
					return false;
			}
		},

		tryTriggerPendingExplorerDialogue: function (storyTag) {
			let explorers = GameGlobals.playerHelper.getExplorers();

			let preferredExplorers = StoryConstants.getPreferredExplorersForStoryTag(storyTag);

			let explorerScore = function (explorerVO) {
				for (let i = 0; i < preferredExplorers.length; i++) {
					let preferredExplorerID = preferredExplorers[i];
					if (explorerVO && explorerVO.id && explorerVO.id.indexOf(preferredExplorerID) >= 0) {
						return 1000 - i;
					}
				}

				let score = explorerVO.trust;
				if (explorerVO.inParty) score *= 2;
				if (ExplorerConstants.isTemplate(explorerVO)) score *= 2;
				if (ExplorerConstants.isUnique(explorerVO)) score *= 3;

				return score;
			}
			let sortedExplorers = explorers.sort((a, b) => explorerScore(b) - explorerScore(a));
			
			let setting = DialogueConstants.dialogueSettings.interact;

			for (let i = 0; i < sortedExplorers.length; i++) {
				let explorerVO = sortedExplorers[i];
				let validDialogues = GameGlobals.dialogueHelper.getExplorerValidDialogues(explorerVO, setting, storyTag);
				if (validDialogues.length > 0) {
					log.i("add pending dialogue: " + storyTag, this);
					explorerVO.pendingDialogue = storyTag;
					return true;
				}
			}

			return false;
		},

		startDialogue: function () {
			let pageID = this.selectFirstPage();

			if (!pageID && pageID !== 0) {
				log.e("no first page found for dialogue " + GameGlobals.dialogueHelper.getCurrentDialogeID(), this);
				if (GameConstants.isDebugVersion) debugger
				return;
			}
			
			this.startPage(pageID);

			this.dialogueNodes.head.dialogue.isStarted = true;
		},

		startPage: function (pageID, selectionParam) {
			let pageVO = this.dialogueNodes.head.dialogue.activeDialogue.pagesByID[pageID];

			if (!pageVO) return;

			log.i("start dialogue page: " + pageID);

			pageVO.randomSeed = Math.floor(Math.random() * 1000);

			// performn action if any and save its results (if immediate) to display on page
			let actionResultVO = null;
			if (pageVO && pageVO.action) {
				GameGlobals.playerActionFunctions.startAction(pageVO.action, selectionParam, (resultVO) => {
					actionResultVO = resultVO;
				});
			}

			if (pageVO.resultTemplate) {
				let currentResultVO = this.getPageResult(pageVO.resultTemplate);
				GameGlobals.playerActionResultsHelper.preCollectRewards(currentResultVO);
				this.dialogueNodes.head.dialogue.currentResultVO = currentResultVO;
			} else if (actionResultVO) {
				this.dialogueNodes.head.dialogue.currentResultVO = actionResultVO;
			} else {
				this.dialogueNodes.head.dialogue.currentResultVO = null;
			}

			this.dialogueNodes.head.dialogue.currentPageID = pageID;
		},

		endPage: function () {
			let currentPageVO = GameGlobals.dialogueHelper.getCurrentPageVO();
			if (!currentPageVO) return;
			let dialogueVO = this.dialogueNodes.head.dialogue.activeDialogue;
			let dialogueID = dialogueVO.dialogueID;
			
			if (this.dialogueNodes.head.dialogue.currentResultVO) {
				let explorerVO = this.dialogueNodes.head.dialogue.explorerVO;
				let characterVO = this.dialogueNodes.head.dialogue.characterVO;

				let resultVO = this.dialogueNodes.head.dialogue.currentResultVO;
				let resultContext = { explorerVO: explorerVO };

				// result may have been collected already if part of action
				if (!resultVO.collected) GameGlobals.playerActionResultsHelper.collectRewards(true, resultVO, resultContext);

				if (resultVO.removeCharacter) {
					if (characterVO) {
						GlobalSignals.removeCharacterSignal.dispatch(characterVO.instanceID);
					}
				}

				if (resultVO.replaceDialogue) {
					if (characterVO) {
						if (!characterVO.completedDialogues) characterVO.completedDialogues = [];
						characterVO.completedDialogues.push(dialogueID);
						characterVO.lastShownDialogue = null;
					}
				}

				this.dialogueNodes.head.dialogue.currentResultVO = null;
			}

			if (currentPageVO && currentPageVO.fightEnemyID) {
				GameGlobals.fightHelper.handleScriptedFight(currentPageVO.fightEnemyID);
			}

			if (currentPageVO.logMessageKey) {
				let textParams = GameGlobals.dialogueHelper.getDialogueTextParams(dialogueVO, currentPageVO, null, false);
				let msg = {	
					textKey: currentPageVO.logMessageKey,
					textParams: textParams
				};
				GameGlobals.playerHelper.addLogMessage(null, msg);
			}

			this.dialogueNodes.head.dialogue.currentPageID = null;
		},

		selectPendingOption: function () {
			let dialogueComponent = this.dialogueNodes.head.dialogue;

			let currentPageVO = GameGlobals.dialogueHelper.getCurrentPageVO();

			if (!currentPageVO) {
				log.e("no current page found for dialogue " + GameGlobals.dialogueHelper.getCurrentDialogeID(), this);
				this.endDialogue();
				return;
			}

			let optionID = dialogueComponent.pendingSelectionID;

			dialogueComponent.pendingSelectionID = null;

			let optionVO = currentPageVO.optionsByID[optionID];

			if (!optionVO) {
				log.e("no option '" + optionID + "' found for dialogue " + GameGlobals.dialogueHelper.getCurrentDialogeID(), this);
				this.endDialogue();
				return;
			}

			// TODO check conditions

			let responsePageID = optionVO.responsePageID;
			let selectionParam = GameGlobals.dialogueHelper.getCurrentPageSelection();

			this.endPage(); 

			if (responsePageID === "END") {
				this.endDialogue();
				return;
			}

			this.startPage(responsePageID, selectionParam);
		},

		endDialogue: function () {
			let dialogueVO = this.dialogueNodes.head.dialogue.activeDialogue;
			let explorerVO = this.dialogueNodes.head.dialogue.explorerVO;
			let dialogueID = dialogueVO.dialogueID;
			
			this.endPage();

			if (explorerVO && explorerVO.pendingDialogue == dialogueVO.storyTag) {
				log.i("complete pending dialogue: " + dialogueVO.storyTag, this);
				explorerVO.pendingDialogue = null;
			}

			if (explorerVO) {
				if (!explorerVO.seenDialogues) explorerVO.seenDialogues = [];
				if (explorerVO.seenDialogues.indexOf(dialogueID) < 0) {
					explorerVO.seenDialogues.push(dialogueID);
				}
			}

			if (GameGlobals.gameState.seenDialogues.indexOf(dialogueID) < 0) {
				GameGlobals.gameState.seenDialogues.push(dialogueID);
			}

			this.dialogueNodes.head.entity.remove(DialogueComponent);

			if (dialogueVO) {
				GlobalSignals.dialogueCompletedSignal.dispatch(dialogueVO.storyTag);
			}
		},

		selectFirstPage: function () {
			if (!this.dialogueNodes.head.dialogue) return null;
			if (!this.dialogueNodes.head.dialogue.activeDialogue) return null;
			if (!this.dialogueNodes.head.dialogue.activeDialogue.pages) return null;
			if (this.dialogueNodes.head.dialogue.activeDialogue.pages.length == 0) return null;
			return this.dialogueNodes.head.dialogue.activeDialogue.pages[0].pageID;
		},

		getPageResult: function (resultTemplate) {
			if (resultTemplate.templateAction) {
				return GameGlobals.playerActionResultsHelper.getResultVOByAction(resultTemplate.templateAction);
			} else {
				return resultTemplate.clone();
			}
		},

		onDialogueNodeAdded: function (node) {
			this.startDialogue();
		},

		onTriggerDialogue: function (owner, storyTag) {
			GameGlobals.gameState.pendingDialogues.push({ owner: owner, storyTag: storyTag });
		},
		
		
	});

	return DialogueSystem;
});
