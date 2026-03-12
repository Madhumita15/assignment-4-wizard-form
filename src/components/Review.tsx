


import { Box, Button, Container, Paper, Typography, Divider, Stack } from '@mui/material'
import { useContext } from 'react'
import { CreateFormContext } from '../context/CreateFormContext'

const Review = () => {
    const context = useContext(CreateFormContext)
        if(!context){
            throw new Error("Form Context is not provided")
        }
        const {state, dispatch} = context
        console.log("state", state)

        const handleBack = ()=>{
            dispatch({type: "PREV_STEP"})

        }

        const handleSubmit = ()=>{
            console.log(state.data)

        }
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minHeight: '80vh',
          py: 2,
          marginTop: '30px'
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 2,
            background: 'linear-gradient(135deg, #ffffff 0%, #f5f7fa 100%)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          }}
        >
          

          <Stack spacing={3}>
            {/* Personal Information Section */}
            <Box>
              <Typography
                variant='h6'
                sx={{
                  mb: 2,
                  fontWeight: 600,
                  color: 'primary.main',
                  textTransform: 'uppercase',
                  fontSize: '0.9rem',
                  letterSpacing: 0.5,
                }}
              >
                Personal Information
              </Typography>
              <Stack spacing={1.5} sx={{ ml: 2 }}>
                <Typography variant='body1' sx={{ color: '#555' }}>
                  <strong>Username:</strong> {state.data.firstname} {state.data.lastname}
                </Typography>
                <Typography variant='body1' sx={{ color: '#555' }}>
                  <strong>Email:</strong> {state.data.email}
                </Typography>
                {state.data.phone && (
                  <Typography variant='body1' sx={{ color: '#555' }}>
                    <strong>Phone Number:</strong> {state.data.phone}
                  </Typography>
                )}
              </Stack>
            </Box>

            <Divider sx={{ my: 1 }} />

            {/* Academic Information Section */}
            <Box>
              <Typography
                variant='h6'
                sx={{
                  mb: 2,
                  fontWeight: 600,
                  color: 'primary.main',
                  textTransform: 'uppercase',
                  fontSize: '0.9rem',
                  letterSpacing: 0.5,
                }}
              >
                Academic Information
              </Typography>
              <Stack spacing={1.5} sx={{ ml: 2 }}>
                <Typography variant='body1' sx={{ color: '#555' }}>
                  <strong>Institution Name:</strong> {state.data.institute}
                </Typography>
                <Typography variant='body1' sx={{ color: '#555' }}>
                  <strong>Degree:</strong> {state.data.degree}
                </Typography>
                <Typography variant='body1' sx={{ color: '#555' }}>
                  <strong>Marks:</strong> {state.data.marks}
                </Typography>
                {state.data.department && (
                  <Typography variant='body1' sx={{ color: '#555' }}>
                    <strong>Department:</strong> {state.data.department}
                  </Typography>
                )}
              </Stack>
            </Box>

            <Divider sx={{ my: 1 }} />

            {/* Address Information Section */}
            <Box>
              <Typography
                variant='h6'
                sx={{
                  mb: 2,
                  fontWeight: 600,
                  color: 'primary.main',
                  textTransform: 'uppercase',
                  fontSize: '0.9rem',
                  letterSpacing: 0.5,
                }}
              >
                Address Information
              </Typography>
              <Stack spacing={1.5} sx={{ ml: 2 }}>
                <Typography variant='body1' sx={{ color: '#555' }}>
                  <strong>Present Address:</strong> {state.data.presentaddress}
                </Typography>
                <Typography variant='body1' sx={{ color: '#555' }}>
                  <strong>City:</strong> {state.data.city}
                </Typography>
                {state.data.state && (
                  <Typography variant='body1' sx={{ color: '#555' }}>
                    <strong>State:</strong> {state.data.state}
                  </Typography>
                )}
              </Stack>
            </Box>
          </Stack>

        
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              gap: 4,
              justifyContent: 'right',
              mt: 4,
            }}
          >
            <Button
              variant='contained'
              color='error'
              onClick={handleBack}
              sx={{
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 500,
                borderRadius: 1,
                
              }}
            >
              Back
            </Button>

            <Button
              variant='contained'
              color='primary'
              onClick={handleSubmit}
              sx={{
                
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 500,
                borderRadius: 1,
              }}
            >
              Submit
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  )
}

export default Review
