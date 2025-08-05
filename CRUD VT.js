import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  listItem: {
    fontSize: 16,
    paddingVertical: 6,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#fff',
    color: '#333',
  },
  container: {
    flexGrow: 1,
    backgroundColor: '#e5e5e5',
    paddingHorizontal: 150,
    paddingVertical: 50,
  },
  title: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: 1,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  sectionTitle: {
    fontSize: 50,
    fontWeight: '400',
    marginBottom: 18,
    color: '#444',
    borderBottomWidth: 2,
    borderBottomColor: '#3498db',
    paddingBottom: 8,
  },
});

export default styles;
