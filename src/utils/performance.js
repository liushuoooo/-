/**
 * 性能优化工具
 * 用于处理事件监听器的性能优化
 */

/**
 * 添加 passive 事件监听器
 * @param {Element} element - 目标元素
 * @param {string} event - 事件类型
 * @param {Function} handler - 事件处理函数
 * @param {Object} options - 选项
 */
export function addPassiveEventListener(element, event, handler, options = {}) {
  const defaultOptions = {
    passive: true,
    capture: false,
    ...options
  }
  
  // 检查浏览器是否支持 passive 选项
  let supportsPassive = false
  try {
    const opts = Object.defineProperty({}, 'passive', {
      get() {
        supportsPassive = true
        return true
      }
    })
    window.addEventListener('testPassive', null, opts)
    window.removeEventListener('testPassive', null, opts)
  } catch (e) {
    // 浏览器不支持 passive
  }
  
  if (supportsPassive) {
    element.addEventListener(event, handler, defaultOptions)
  } else {
    element.addEventListener(event, handler, defaultOptions.capture)
  }
}

/**
 * 移除事件监听器
 * @param {Element} element - 目标元素
 * @param {string} event - 事件类型
 * @param {Function} handler - 事件处理函数
 * @param {Object} options - 选项
 */
export function removeEventListener(element, event, handler, options = {}) {
  const defaultOptions = {
    passive: true,
    capture: false,
    ...options
  }
  
  element.removeEventListener(event, handler, defaultOptions)
}

/**
 * 节流函数 - 用于优化高频事件
 * @param {Function} func - 要节流的函数
 * @param {number} wait - 等待时间（毫秒）
 * @param {Object} options - 选项
 */
export function throttle(func, wait, options = {}) {
  let timeout
  let previous = 0
  const { leading = true, trailing = true } = options
  
  const throttled = function(...args) {
    const now = Date.now()
    if (!previous && !leading) previous = now
    const remaining = wait - (now - previous)
    
    if (remaining <= 0 || remaining > wait) {
      if (timeout) {
        clearTimeout(timeout)
        timeout = null
      }
      previous = now
      func.apply(this, args)
    } else if (!timeout && trailing) {
      timeout = setTimeout(() => {
        previous = leading ? Date.now() : 0
        timeout = null
        func.apply(this, args)
      }, remaining)
    }
  }
  
  throttled.cancel = function() {
    clearTimeout(timeout)
    previous = 0
    timeout = null
  }
  
  return throttled
}

/**
 * 防抖函数 - 用于优化高频事件
 * @param {Function} func - 要防抖的函数
 * @param {number} wait - 等待时间（毫秒）
 * @param {boolean} immediate - 是否立即执行
 */
export function debounce(func, wait, immediate = false) {
  let timeout
  
  const debounced = function(...args) {
    const later = () => {
      timeout = null
      if (!immediate) func.apply(this, args)
    }
    
    const callNow = immediate && !timeout
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
    
    if (callNow) func.apply(this, args)
  }
  
  debounced.cancel = function() {
    clearTimeout(timeout)
    timeout = null
  }
  
  return debounced
}

/**
 * 优化滚轮事件处理
 * @param {Element} element - 目标元素
 * @param {Function} handler - 事件处理函数
 * @param {Object} options - 选项
 */
export function optimizeWheelEvent(element, handler, options = {}) {
  const { 
    passive = true, 
    throttleWait = 16, // 约60fps
    preventDefault = false 
  } = options
  
  const throttledHandler = throttle((e) => {
    if (preventDefault && !passive) {
      e.preventDefault()
    }
    handler(e)
  }, throttleWait)
  
  addPassiveEventListener(element, 'wheel', throttledHandler, { 
    passive: !preventDefault 
  })
  
  return {
    destroy() {
      removeEventListener(element, 'wheel', throttledHandler, { 
        passive: !preventDefault 
      })
    }
  }
} 