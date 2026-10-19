define([
	'utils/MathUtils',
], function (
	MathUtils
) {
	let UIAnimations = {
		
		DEFAULT_ANIM_DURATION: 600,
		LONG_ANIM_DURATION: 1500,
		MAX_NUMBER_ANIM_STEPS: 10,
		MIN_NUMBER_ANIM_STEP_DURATION: 50,
		MAX_NUMBER_ANIM_STEP_DURATION: 250,

		// thresholds for rounding number animation steps
		ROUND_NUMBER_ANIM_TO_ONE_ABOVE: 2,
		ROUND_NUMBER_ANIM_TO_FIVE_ABOVE: 10,
		ROUND_NUMBER_ANIM_TO_TEN_ABOVE: 100,
		FEEDBACK_ANIM_DURATION: 900,
		HIGHLIGHT_ANIMATION_CLASS: "ui-animate-highlight",
		REVEAL_ANIMATION_CLASS: "ui-animate-reveal",
		REVEAL_PENDING_CLASS: "ui-animate-reveal-pending",
		
		debugAnimations: false,
		animData: {},
		
		shouldAnimateChange: function (previousValue, currentValue, previousTime, currentTime, accumulationPerSec) {
			if (!Number.isFinite(previousTime) || !Number.isFinite(currentTime)) {
				return false;
			}

			let change = (currentValue - previousValue);
			if (change == 0) {
				return false;
			}
			if (Math.abs(change) < 0.01) return false;

			if (accumulationPerSec == 0) {
				return true;
			}

			if (Math.abs(change) < accumulationPerSec) return false;

			let secondsPassed = currentTime - previousTime;
			if (secondsPassed <= 0) {
				return false;
			}

			let changePerSec = change / secondsPassed;
			return Math.abs(changePerSec / accumulationPerSec) > 2;
		},
		
		animateOrSetNumber: function ($elem, animate, targetValue, suffix, flipNegative, roundingFunc) {
			if (animate) {
				UIAnimations.animateNumber($elem, targetValue, suffix, flipNegative, roundingFunc);
			} else {
				UIAnimations.stopAnimation($elem, "number-anim");
				UIAnimations.setNumber($elem, targetValue, roundingFunc, suffix);
			}
		},
		
		animateNumber: function ($elem, targetValue, suffix, flipNegative, roundingFunc) {
			roundingFunc = roundingFunc || ((num) => num);
			let animType = "number-anim";
			let roundedTargetValue = UIAnimations.parseRawNumber(roundingFunc(targetValue));
			let prefersReducedMotion = UIAnimations.prefersReducedMotion();
			let currentTargetValue = parseFloat(UIAnimations.getCurrentTarget($elem, animType));
			if (currentTargetValue === roundedTargetValue) {
				if (prefersReducedMotion) {
					UIAnimations.stopAnimation($elem, animType);
					UIAnimations.setNumber($elem, targetValue, roundingFunc, suffix);
				}
				return false;
			}
			UIAnimations.stopAnimation($elem, animType);
			if (prefersReducedMotion) {
				UIAnimations.setNumber($elem, targetValue, roundingFunc, suffix);
				return false;
			}

			let isValueSet = $elem.attr("data-value-set");
			if (!isValueSet) {
				UIAnimations.setNumber($elem, targetValue, roundingFunc, suffix);
				return false;
			}
			
			let startValue = parseFloat($elem.first().text()) || 0;
			let diff = roundedTargetValue - startValue;
			if (diff === 0) {
				return false;
			}

			let plan = UIAnimations.createNumberAnimationPlan(startValue, roundedTargetValue, roundingFunc, flipNegative);
			UIAnimations.runNumberAnimation($elem, animType, targetValue, suffix, roundingFunc, plan);

			return true;
		},

		createNumberAnimationPlan: function (startValue, targetValue, roundingFunc, flipNegative) {
			let diff = targetValue - startValue;
			let numValueSteps = Math.min(Math.ceil(Math.abs(diff)), this.MAX_NUMBER_ANIM_STEPS);
			let stepDuration = MathUtils.clamp(
				this.DEFAULT_ANIM_DURATION / numValueSteps,
				this.MIN_NUMBER_ANIM_STEP_DURATION,
				this.MAX_NUMBER_ANIM_STEP_DURATION
			);

			let multiple = 0;
			if (diff > this.ROUND_NUMBER_ANIM_TO_TEN_ABOVE) {
				multiple = 10;
			} else if (diff > this.ROUND_NUMBER_ANIM_TO_FIVE_ABOVE) {
				multiple = 5;
			} else if (diff > this.ROUND_NUMBER_ANIM_TO_ONE_ABOVE || (Number.isInteger(startValue) && Number.isInteger(targetValue))) {
				multiple = 1;
			}
			let roundingFuncStep = function (v) {
				return multiple >= 1 ? MathUtils.roundToMultiple(roundingFunc(v), multiple) : roundingFunc(v);
			};

			let isNegative = diff < 0;
			if (flipNegative) isNegative = !isNegative;
			let stepValue = numValueSteps > 1 ? diff / numValueSteps : diff;

			return {
				startValue: startValue,
				numValueSteps: numValueSteps,
				stepDuration: stepDuration,
				roundingFuncStep: roundingFuncStep,
				isNegative: isNegative,
				stepValue: stepValue,
			};
		},

		runNumberAnimation: function ($elem, animType, targetValue, suffix, roundingFunc, plan) {
			let step = 0;
			let data = {
				roundingFunc: roundingFunc,
				suffix: suffix,
			};
			let animId = UIAnimations.startNumberAnimation($elem, animType, plan.isNegative, UIAnimations.parseRawNumber(roundingFunc(targetValue)), plan.stepDuration, data, function () {
				step++;
				let currentValue = plan.startValue + step * plan.stepValue;
				if (step == plan.numValueSteps) {
					UIAnimations.setNumber($elem, targetValue, roundingFunc, suffix);
					UIAnimations.endAnimation($elem, animType, animId, plan.stepDuration);
				} else {
					UIAnimations.setNumber($elem, currentValue, plan.roundingFuncStep, suffix);
				}
			});
		},
				
		animateNumberEnd: function ($elem) {
			let animType = "number-anim";
			let animId = UIAnimations.getCurrentId($elem, animType);
			if (!animId) {
				return;
			}
			let data = UIAnimations.animData[animId];
			UIAnimations.setNumber($elem, data.targetValue, data.roundingFunc, data.suffix);
			UIAnimations.endAnimation($elem, animType, animId, 0);
		},
		
		setNumber: function ($elem, value, roundingFunc, suffix) {
			suffix = suffix || "";
			$elem.text(roundingFunc(value) + "" + suffix);
			$elem.attr("data-value-set", true);
		},
		
		animateIcon: function ($elem, duration) {
			let animType = "icon-anim";
			duration = duration || this.DEFAULT_ANIM_DURATION;

			if (this.prefersReducedMotion()) {
				let currentAnimId = this.getCurrentId($elem, animType);
				if (currentAnimId != null) {
					clearTimeout(currentAnimId);
					this.clearAnimation($elem, animType, currentAnimId);
				}
				return;
			}
			
			this.setupAnimationData($elem, animType, false);
			
			let animId = setTimeout(function () {
				UIAnimations.clearAnimation($elem, animType, animId);
			}, duration);
			
			$elem.attr("data-" + animType + "-id", animId);
		},

		animateElement: function ($elem, animationClass, duration) {
			if (!$elem || !$elem.length) return;

			let dataKey = "ui-animation-timeout-" + animationClass;
			let currentTimeout = $elem.data(dataKey);
			if (currentTimeout != null) {
				clearTimeout(currentTimeout);
			}

			if (this.prefersReducedMotion()) {
				$elem.removeClass(animationClass);
				$elem.removeData(dataKey);
				return;
			}

			duration = duration || this.FEEDBACK_ANIM_DURATION;
			let isAnimating = $elem.hasClass(animationClass);
			$elem.removeClass(animationClass);
			if (isAnimating && $elem[0]) {
				$elem[0].offsetWidth;
			}
			$elem.addClass(animationClass);

			let timeout = setTimeout(function () {
				if ($elem.data(dataKey) !== timeout) return;
				$elem.removeClass(animationClass);
				$elem.removeData(dataKey);
			}, duration);
			
			$elem.data(dataKey, timeout);
		},

		prefersReducedMotion: function () {
			return typeof window !== "undefined"
				&& typeof window.matchMedia === "function"
				&& window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		},
		
		getCurrentTarget: function ($elem, animType) {
			return $elem.attr("data-" + animType + "-target")
		},
		
		getCurrentId: function ($elem, animType) {
			return $elem.attr("data-" + animType + "-id");
		},
		
		startNumberAnimation: function ($elem, animType, isNegative, targetValue, stepDuration, data, fn) {
			this.setupAnimationData($elem, animType, isNegative, targetValue);
			let animId = setInterval(function () { fn(); }, stepDuration);
			
			$elem.attr("data-" + animType + "-id", animId);
			
			data = data || {};
			data.animType = animType;
			data.stepDuration = stepDuration;
			data.targetValue = targetValue;
			UIAnimations.animData[animId] = data;
			if (UIAnimations.debugAnimations) log.i("[anim] " + animId + " start " + targetValue);
			return animId;
		},
		
		setupAnimationData: function ($elem, animType, isNegative, targetValue) {
			if (targetValue || targetValue === 0) $elem.attr("data-" + animType + "-target", targetValue);
			$elem.attr("data-ui-animation", true);
			$elem.toggleClass("ui-anim", true);
			if (isNegative)
				$elem.toggleClass("ui-anim-negative", true);
			else
				$elem.toggleClass("ui-anim-positive", true);
		},

		stopAnimation: function ($elem, animType) {
			let currentAnimId = UIAnimations.getCurrentId($elem, animType);
			if (currentAnimId != null) {
				UIAnimations.endAnimation($elem, animType, currentAnimId);
			}
		},
		
		endAnimation: function ($elem, animType, animId, duration) {
			if (UIAnimations.debugAnimations) log.i("[anim] " + animId + " end");
			clearInterval(animId);
			if (duration > 0) {
				setTimeout(function () {
					UIAnimations.clearAnimation($elem, animType, animId);
				}, duration);
			} else {
				UIAnimations.clearAnimation($elem, animType, animId);
			}
		},
		
		clearAnimation: function ($elem, animType, animId) {
			let currentAnimId = UIAnimations.getCurrentId($elem, animType);
			delete UIAnimations.animData[animId];
			if (currentAnimId == null || String(currentAnimId) !== String(animId)) {
				return;
			}

			$elem.removeAttr("data-" + animType + "-id");
			$elem.removeAttr("data-ui-animation");
			$elem.toggleClass("ui-anim", false);
			$elem.toggleClass("ui-anim-negative", false);
			$elem.toggleClass("ui-anim-positive", false);
		},

		isActivelyAnimating: function ($elem, previousTime, currentTime) {
			if (currentTime && previousTime && currentTime - previousTime > this.LONG_ANIM_DURATION * 2) return false;
			return this.isAnimating($elem);
		},
		
		isAnimating: function ($elem) {
			return $elem.attr("data-ui-animation");
		},
		
		parseRawNumber: function (numberString) {
			let s = numberString;
			if (typeof numberString == "string") {
				s = numberString.replaceAll(/\D/g,'');
			}
			return parseFloat(s)
		}
		
	};

	return UIAnimations;
});
