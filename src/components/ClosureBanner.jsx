import { Box, Container, Flex, Text } from '@chakra-ui/react'
import { MdWarningAmber } from 'react-icons/md'

export function ClosureBanner() {
  return (
    <Box
      role="alert"
      bg="red.700"
      color="white"
      borderBottomWidth="1px"
      borderColor="red.900"
      px={4}
      py={{ base: 2.5, md: 3 }}
    >
      <Container maxW="7xl" p={0}>
        <Flex align="center" justify="center" gap={3} textAlign={{ base: 'left', md: 'center' }}>
          <Box as="span" lineHeight={0} flexShrink={0} aria-hidden>
            <MdWarningAmber size={24} />
          </Box>
          <Text fontSize={{ base: 'sm', md: 'md' }} lineHeight="short">
            <Text as="strong" fontWeight="bold">
              Temporarily closed — power outage.
            </Text>{' '}
            Due to a widespread outage in Richmond, our restaurant is closed until further notice.
            We apologize for the inconvenience.
          </Text>
        </Flex>
      </Container>
    </Box>
  )
}
