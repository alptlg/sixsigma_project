import { expect, test } from 'vitest'
import { fmtInterval, fmtMoney, fmtNum, fmtR } from './format.js'

test('reliability shows two digits past the first non-9', () => {
  expect(fmtR(0.9999854711548958)).toBe('0.999985')
  expect(fmtR(0.99931)).toBe('0.99931')
  expect(fmtR(0.5)).toBe('0.5000')
  expect(fmtR(1)).toBe('1')
  expect(fmtR(1 - 1e-13)).toBe('> 0.999999999')   // below 1 never prints as 1
  expect(fmtR(undefined)).toBe('–')
})

test('numbers, money and intervals', () => {
  expect(fmtNum(4.6984668969112136)).toBe('4.70')
  expect(fmtNum(25.004902981570027)).toBe('25.0')
  expect(fmtNum(0)).toBe('0')
  expect(fmtNum(62340.14)).toBe('62,340')
  expect(fmtMoney(62340.14)).toBe('$62,340')
  expect(fmtMoney(8.21)).toBe('$8.21')
  expect(fmtInterval(0, 25.004902981570027)).toBe('[0, 25.0]')
  expect(fmtNum(null)).toBe('–')
})
