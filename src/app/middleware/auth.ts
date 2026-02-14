import { Request, Response, NextFunction } from 'express'
import httpStatus from 'http-status'
import ApiError from '../utils/ApiError'
import { verifyToken } from '../modules/auth/auth.utils'
import { envVars } from '../../config/envVariable.config'

export const auth = () => {
  return (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization

    if (!authHeader) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'Unauthorized')
    }

    const token = authHeader.split(' ')[1]

    if (!token) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'Unauthorized')
    }

    const decoded = verifyToken(token, envVars.jwt_access_secret!)

    req.user = decoded // 👈 THIS IS THE KEY LINE

    next()
  }
}
