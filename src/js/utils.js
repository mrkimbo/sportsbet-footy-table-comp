/**
 * Created with JetBrains PhpStorm.
 * User: kimh
 * Date: 13/09/13
 * Time: 11:23 AM
 */

(function(){

  'use strict';

  /**
   * QuerySelector helpers that automatically return results as iterable arrays
   */
  /*Element.prototype.find = document.find = function() {
    return this.querySelector.apply(this, arguments);
  };
  Element.prototype.findAll = document.findAll = function() {
    var r = this.querySelectorAll.apply(this, arguments);
    return r.length ? Array.prototype.constructor.apply(null,r) : [];
  };*/

  var Utils = {

    /**
     * Check if we're in a mobile browser.
     * @returns {boolean}
     */
    isMobile: function() {
      var b = false;
      (function(a) {
        b = (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(a) ||
          /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0,4)));
      })(navigator.userAgent||navigator.vendor||window.opera);
      return b;
    },

    /**
     * Reports whether touch interaction is available.
     * @returns {boolean}
     */
    isTouchEnabled: function() {
      return !!('ontouchstart' in window);
    },

    /**
     *Check if we're in Internet Explorer
     */
    isIE: function() {
      return (/MSIE/i).test(navigator.userAgent);
    },

    /**
     * Check if we're in IE9 or later
     * @return {boolean}
     */
    gteIE9: function() {
      if(!this.isIE()) return true;
      var ver = navigator.userAgent.match(/MSIE ([0-9])/);
      return ver ? parseInt(ver[1]||9) >= 9 : false;
    },

    /**
     * Replacement for GSAP CSSPlugin as it's 32k.
     * Applies 'px' based CSS values to tween targets.
     * Note: Only supports px,% and deg units. Initial values of 'auto' are
     * treated as 'px'
     */
    applyCSS: function() {
      var i, v, s, props = this._propLookup;
      for(i in props) {
        if(props.hasOwnProperty(i)) {
          // if first time accessed, store initial value and eval units:
          if(props[i].start === undefined) {
            s = getComputedStyle(this._propLookup[i].t)[i];
            if(s === 'auto') {
              props[i].unit = 'px';
            } else {
              props[i].unit = s.match(/[^0-9]+$/i) || '';
            }
            props[i].start = parseFloat(s) || 0.0;
          }
          v = props[i].start + ((this.vars[i] - props[i].start) * this.ratio);
          /*log(props[i].start + '[' + props[i].unit + '] -> ' + this.vars[i] +
           '*' + this.ratio + ': ' + v
           );*/
          this.target.style[i] = v + props[i].unit;
        }
      }
    },

    getElementOffset: function( el ) {
      var _x = 0;
      var _y = 0;
      while( el && !isNaN( el.offsetLeft ) && !isNaN( el.offsetTop ) ) {
        _x += el.offsetLeft - el.scrollLeft;
        _y += el.offsetTop - el.scrollTop;
        el = el.offsetParent;
      }
      return { top: _y, left: _x };
    }
  };

  /**
   * Logging helper.
   * @param {...*} args
   */
  window.log = function() {
    if(!window.console || !window.console.log || window.DEBUG === false) {
      return;
    }
    // ie9 fix:
    if(typeof console.log === 'object') {
      Function.prototype.bind.call(console.log,console)
        .apply(console,arguments);
    } else {
      console.log.apply(console,arguments);
    }
  };

  // drop into window scope:
  window.utils = Utils;

})();
