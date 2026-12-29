import unittest

from times1 import times_1


class Times(unittest.TestCase):
    def test_two(self):
        self.assertEqual(times_1(2), 2)
