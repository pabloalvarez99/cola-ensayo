import unittest

from times5 import times_5


class Times(unittest.TestCase):
    def test_two(self):
        self.assertEqual(times_5(2), 10)
