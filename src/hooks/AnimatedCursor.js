import React, { useEffect, useRef, useState, useCallback } from "react"

const IsDevice = (() => {
  if (typeof navigator == 'undefined') return

  let ua = navigator.userAgent

  return {
    info: ua,

    Android() {
      return ua.match(/Android/i)
    },
    BlackBerry() {
      return ua.match(/BlackBerry/i)
    },
    IEMobile() {
      return ua.match(/IEMobile/i)
    },
    iOS() {
      return ua.match(/iPhone|iPad|iPod/i)
    },
    iPad() {
      return (
        ua.match(/Mac/) &&
        navigator.maxTouchPoints &&
        navigator.maxTouchPoints > 2
      )
    },
    OperaMini() {
      return ua.match(/Opera Mini/i)
    },

    /**
     * Any Device
     */
    any() {
      return (
        IsDevice.Android() ||
        IsDevice.BlackBerry() ||
        IsDevice.iOS() ||
        IsDevice.iPad() ||
        IsDevice.OperaMini() ||
        IsDevice.IEMobile()
      )
    }
  }
})()


function useEventListener(eventName, handler, element = document) {
  const savedHandler = useRef()

  useEffect(() => {
    savedHandler.current = handler
  }, [handler])

  useEffect(() => {
    const isSupported = element && element.addEventListener
    if (!isSupported) return

    const eventListener = (event) => savedHandler.current(event)

    element.addEventListener(eventName, eventListener)

    return () => {
      element.removeEventListener(eventName, eventListener)
    }
  }, [eventName, element])
}

/**
* Cursor Core
* Replaces the native cursor with a custom animated cursor, consisting
* of an inner and outer dot that scale inversely based on hover or click.
*
* @author Stephen Scaff (github.com/stephenscaff)
*
* @param {string} color - rgb color value
* @param {number} outerAlpha - level of alpha transparency for color
* @param {number} innerSize - inner cursor size in px
* @param {number} innerScale - inner cursor scale amount
* @param {number} outerSize - outer cursor size in px
* @param {number} outerScale - outer cursor scale amount
* @param {object} outerStyle - style object for outer cursor
* @param {object} innerStyle - style object for inner cursor
* @param {array}  clickables - array of clickable selectors
*
*/
function CursorCore({
  innerStyle,
  color = '220, 90, 90',
  innerSize = 16,
  hoverScale = 2.2,
  clickScale = 2.8,
  clickables = [
    'a',
    'input[type="text"]',
    'input[type="email"]',
    'input[type="number"]',
    'input[type="submit"]',
    'input[type="image"]',
    'label[for]',
    'select',
    'textarea',
    'button',
    '.link'
  ]
}) {
  const cursorRef = useRef()
  const [isVisible, setIsVisible] = useState(false)
  const [isActive, setIsActive] = useState(false)
  const [isActiveClickable, setIsActiveClickable] = useState(false)

  const cursorCoords = useRef({ x: 0, y: 0 })
  const activeRef = useRef(false)
  const activeClickableRef = useRef(false)

  useEffect(() => {
    activeRef.current = isActive
  }, [isActive])

  useEffect(() => {
    activeClickableRef.current = isActiveClickable
  }, [isActiveClickable])

  const getScale = useCallback(() => {
    if (activeClickableRef.current) return clickScale
    if (activeRef.current) return hoverScale
    return 1
  }, [hoverScale, clickScale])

  const updateCursorPosition = useCallback(() => {
    if (cursorRef.current) {
      const scale = getScale()
      const { x, y } = cursorCoords.current
      cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`
    }
  }, [getScale])

  const onMouseMove = useCallback(({ clientX, clientY }) => {
    cursorCoords.current = { x: clientX, y: clientY }
    updateCursorPosition()
  }, [updateCursorPosition])

  useEffect(() => {
    updateCursorPosition()
  }, [isActive, isActiveClickable, updateCursorPosition])

  const onMouseDown = useCallback(() => setIsActive(true), [])
  const onMouseUp = useCallback(() => setIsActive(false), [])
  const onMouseEnterViewport = useCallback(() => setIsVisible(true), [])
  const onMouseLeaveViewport = useCallback(() => setIsVisible(false), [])

  useEventListener('mousemove', onMouseMove)
  useEventListener('mousedown', onMouseDown)
  useEventListener('mouseup', onMouseUp)
  useEventListener('mouseover', onMouseEnterViewport)
  useEventListener('mouseout', onMouseLeaveViewport)

  useEffect(() => {
    if (isVisible) {
      if (cursorRef.current) cursorRef.current.style.opacity = 1
    } else {
      if (cursorRef.current) cursorRef.current.style.opacity = 0
    }
  }, [isVisible])

  useEffect(() => {
    const clickableEls = document.querySelectorAll(clickables.join(','))

    const handleMouseOver = () => setIsActive(true)
    const handleClick = () => {
      setIsActive(true)
      setIsActiveClickable(false)
    }
    const handleMouseDown = () => setIsActiveClickable(true)
    const handleMouseUp = () => setIsActive(true)
    const handleMouseOut = () => {
      setIsActive(false)
      setIsActiveClickable(false)
    }

    clickableEls.forEach((el) => {
      el.style.cursor = 'none'
      el.addEventListener('mouseover', handleMouseOver)
      el.addEventListener('click', handleClick)
      el.addEventListener('mousedown', handleMouseDown)
      el.addEventListener('mouseup', handleMouseUp)
      el.addEventListener('mouseout', handleMouseOut)
    })

    return () => {
      clickableEls.forEach((el) => {
        el.removeEventListener('mouseover', handleMouseOver)
        el.removeEventListener('click', handleClick)
        el.removeEventListener('mousedown', handleMouseDown)
        el.removeEventListener('mouseup', handleMouseUp)
        el.removeEventListener('mouseout', handleMouseOut)
      })
    }
  }, [clickables])

  const styles = {
    cursorInner: {
      zIndex: 999999,
      display: 'block',
      position: 'fixed',
      top: 0,
      left: 0,
      borderRadius: '50%',
      width: innerSize,
      height: innerSize,
      pointerEvents: 'none',
      backgroundColor: `rgba(${color}, 1)`,
      transition: 'opacity 0.15s ease-in-out, transform 0.05s ease-out',
      willChange: 'transform',
      ...(innerStyle && innerStyle)
    }
  }

  document.body.style.cursor = 'none'

  return (
    <React.Fragment>
      <div ref={cursorRef} style={styles.cursorInner} />
    </React.Fragment>
  )
}

/**
 * AnimatedCursor
 * Calls and passes props to CursorCore if not a touch/mobile device.
 */
function AnimatedCursor({
  outerStyle,
  innerStyle,
  color,
  outerAlpha,
  innerSize,
  innerScale,
  outerSize,
  outerScale,
  trailingSpeed,
  clickables
}) {
  if (typeof navigator !== 'undefined' && IsDevice.any()) {
    return <React.Fragment></React.Fragment>
  }
  return (
    <CursorCore
      outerStyle={outerStyle}
      innerStyle={innerStyle}
      color={color}
      outerAlpha={outerAlpha}
      innerSize={innerSize}
      innerScale={innerScale}
      outerSize={outerSize}
      outerScale={outerScale}
      trailingSpeed={trailingSpeed}
      clickables={clickables}
    />
  )
}


export default AnimatedCursor