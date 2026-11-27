import unittest
from backend import events, retrieve
class PolicyTests(unittest.TestCase):
    def test_known_source(self):
        self.assertEqual(retrieve("access")[0]["id"], "access")
    def test_event_lifecycle(self):
        result=list(events("access"))
        self.assertEqual(result[0]["type"], "RUN_STARTED")
        self.assertEqual(result[-1]["type"], "RUN_FINISHED")
        self.assertIn("owner approval", result[2]["delta"])
    def test_no_source_fallback(self):
        result=list(events("unmatched"))
        self.assertEqual(result[4]["value"], [])
        self.assertIn("No matching source", result[2]["delta"])
if __name__ == "__main__": unittest.main()
