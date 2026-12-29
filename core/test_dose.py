import unittest

from dose import litres


class Dose(unittest.TestCase):
    def test_one_millimetre_on_one_square_metre(self):
        self.assertEqual(litres(1, 1), 1)

    def test_zero(self):
        self.assertEqual(litres(0, 5), 0)
