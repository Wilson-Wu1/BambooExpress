import { Box, Button, Container, Flex, Text } from '@chakra-ui/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { MdKeyboardArrowDown } from 'react-icons/md'
import { useLocation, useNavigate } from 'react-router-dom'
import { getUpcomingHolidayHours } from '../data/holidayHours'

const HOLIDAY_HOURS_ID = 'holiday-hours'
const CREAM = '#FFF8E7'
// Compact (phone) layout up to 1100px wide; single-row desktop layout above it.
const DESKTOP = '@media (min-width: 1101px)'
const COMPACT = '@media (max-width: 1100px)'

function DetailsButton({ compact = false, ...props }) {
  const location = useLocation()
  const navigate = useNavigate()

  const handleClick = () => {
    const el = document.getElementById(HOLIDAY_HOURS_ID)
    if (location.pathname === '/' && el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      // HomePage scrolls to the hash smoothly once it mounts.
      navigate(`/#${HOLIDAY_HOURS_ID}`)
    }
  }

  return (
    <Button
      type="button"
      onClick={handleClick}
      size="sm"
      position="relative"
      flexShrink={0}
      h="auto"
      minH={0}
      minW={0}
      px={compact ? 2.5 : 3}
      py={compact ? 0.5 : 1}
      gap={compact ? 1 : 1.5}
      fontSize={compact ? 'xs' : 'sm'}
      lineHeight="short"
      borderRadius="full"
      bg="transparent"
      color={CREAM}
      borderWidth="1.5px"
      borderColor={CREAM}
      fontWeight="semibold"
      transitionProperty="background-color, color"
      transitionDuration="0.2s"
      _hover={{ bg: CREAM, color: 'green.800' }}
      css={{
        // Invisible padding so the tap target is ~44px tall on touch screens.
        '&::after': { content: '""', position: 'absolute', inset: '-9px -6px' },
      }}
      _focusVisible={{ outline: '2px solid', outlineColor: CREAM, outlineOffset: '2px' }}
      {...props}
    >
      Details
      <MdKeyboardArrowDown aria-hidden />
    </Button>
  )
}

function DateChip({ item }) {
  return (
    <Flex
      as="li"
      align="center"
      gap={1.5}
      flexShrink={0}
      px={{ base: 2.5, md: 3 }}
      py={1}
      borderRadius="full"
      bg={item.closed ? 'red.700' : CREAM}
      color={item.closed ? CREAM : 'green.800'}
      fontSize={{ base: 'xs', md: 'sm' }}
      lineHeight="short"
      whiteSpace="nowrap"
      listStyleType="none"
    >
      <Text as="span" fontWeight="bold">
        {item.short}
      </Text>
      <Text as="span">
        {item.closed ? 'Closed' : item.shortHours}
      </Text>
    </Flex>
  )
}

const FADE_PX = 24

/** Tracks whether the chip row has more content to scroll to on each side. */
function useScrollEdges() {
  const ref = useRef(null)
  const [edges, setEdges] = useState({ left: false, right: false })

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const next = { left: el.scrollLeft > 2, right: el.scrollLeft < max - 2 }
    setEdges((prev) => (prev.left === next.left && prev.right === next.right ? prev : next))
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(update) // also fires once on observe()
    ro.observe(el)
    return () => ro.disconnect()
  }, [update])

  const fade = `${edges.left ? 'transparent' : '#000'} 0, #000 ${FADE_PX}px, #000 calc(100% - ${FADE_PX}px), ${edges.right ? 'transparent' : '#000'} 100%`
  const mask = edges.left || edges.right ? `linear-gradient(to right, ${fade})` : 'none'
  return { ref, update, maskStyle: { maskImage: mask, WebkitMaskImage: mask } }
}

export function HolidayBanner() {
  const { ref: listRef, update: updateEdges, maskStyle } = useScrollEdges()
  const items = getUpcomingHolidayHours()

  // Everything has passed: hide the banner entirely.
  if (items.length === 0) return null

  return (
    <Box
      role="region"
      aria-label="Holiday hours"
      bg="green.800"
      color={CREAM}
      px={4}
      py={2}
      css={{ [DESKTOP]: { paddingBlock: '0.625rem' } }}
    >
      <Container maxW="7xl">
        <Box
          css={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            gap: '0.5rem',
            [DESKTOP]: {
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              gap: '1rem',
            },
          }}
        >
          {/* Compact: label with the Details button right beside it */}
          <Flex align="center" justify="flex-start" gap={5} css={{ [DESKTOP]: { display: 'none' } }}>
            <Text
              fontWeight="bold"
              fontSize="sm"
              textTransform="uppercase"
              letterSpacing="wider"
              flexShrink={0}
              whiteSpace="nowrap"
            >
              Holiday hours
            </Text>
            <DetailsButton compact />
          </Flex>

          {/* Desktop: label on the left */}
          <Text
            fontWeight="bold"
            fontSize="sm"
            textTransform="uppercase"
            letterSpacing="wider"
            whiteSpace="nowrap"
            css={{ display: 'none', [DESKTOP]: { display: 'block', justifySelf: 'start' } }}
          >
            Holiday hours
          </Text>

          <Flex
            as="ul"
            ref={listRef}
            onScroll={updateEdges}
            style={maskStyle}
            m={0}
            p={0}
            gap={2}
            minW={0}
            maxW="100%"
            css={{
              overflowX: 'auto',
              flexWrap: 'nowrap',
              justifyContent: 'flex-start',
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
              WebkitOverflowScrolling: 'touch',
              overscrollBehaviorX: 'contain',
              [DESKTOP]: { overflowX: 'visible', flexWrap: 'wrap', justifyContent: 'center' },
              // Room at the end so the last chip can scroll clear of the fade.
              [COMPACT]: { paddingRight: '20px' },
            }}
          >
            {items.map((item) => (
              <DateChip key={item.short} item={item} />
            ))}
          </Flex>

          {/* Desktop: Details on the right */}
          <Box css={{ display: 'none', [DESKTOP]: { display: 'flex', justifySelf: 'end' } }}>
            <DetailsButton />
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
