import unittest

from times4 import times_4


class Times(unittest.TestCase):
    def test_two(self):
        self.assertEqual(times_4(2), 8)
